use std::collections::VecDeque;
use std::io::{BufRead, BufReader};
use std::path::Path;
use std::process::{Child, ChildStderr, Command, Stdio};
use std::sync::mpsc::{self, RecvTimeoutError};
use std::thread;
use std::time::Duration;

use anyhow::{Context, Result, bail};
use headless_chrome::browser::DEFAULT_ARGS;
use tempfile::TempDir;

const STARTUP_TIMEOUT: Duration = Duration::from_secs(30);
const READY_MARKER: &str = "DevTools listening on ";
const REPORTED_LINES: usize = 5;

pub struct BrowserProcess {
    child: Child,
    _profile: TempDir,
}

impl BrowserProcess {
    pub fn start(executable: &Path, sandbox: bool) -> Result<(Self, String)> {
        let profile = tempfile::Builder::new()
            .prefix("docs_renderer-profile-")
            .tempdir()
            .context("cannot create a browser profile")?;

        let mut command = Command::new(executable);
        command
            .args(DEFAULT_ARGS)
            .args(["--headless", "--disable-gpu", "--hide-scrollbars"])
            .arg("--remote-debugging-port=0")
            .arg(format!("--user-data-dir={}", profile.path().display()))
            .stdin(Stdio::null())
            .stdout(Stdio::null())
            .stderr(Stdio::piped());
        if !sandbox {
            command.args(["--no-sandbox", "--disable-setuid-sandbox"]);
        }

        let mut child = command.spawn().context("the browser did not run")?;
        let stderr = child.stderr.take();
        let process = Self {
            child,
            _profile: profile,
        };
        let address = wait_for_address(stderr.context("the browser has no error output")?)?;
        Ok((process, address))
    }
}

impl Drop for BrowserProcess {
    fn drop(&mut self) {
        let _ = self.child.kill();
        let _ = self.child.wait();
    }
}

fn wait_for_address(stderr: ChildStderr) -> Result<String> {
    let (sender, receiver) = mpsc::channel();
    thread::spawn(move || {
        let mut recent = VecDeque::with_capacity(REPORTED_LINES);
        for line in BufReader::new(stderr).lines().map_while(Result::ok) {
            if let Some(address) = line.trim().strip_prefix(READY_MARKER) {
                let _ = sender.send(Ok(address.to_owned()));
            }
            if recent.len() == REPORTED_LINES {
                recent.pop_front();
            }
            recent.push_back(line);
        }
        let _ = sender.send(Err(Vec::from(recent).join("\n")));
    });

    match receiver.recv_timeout(STARTUP_TIMEOUT) {
        Ok(Ok(address)) => Ok(address),
        Ok(Err(output)) => bail!("the browser stopped right after starting:\n{output}"),
        Err(RecvTimeoutError::Timeout) => bail!(
            "the browser was not ready after {} seconds",
            STARTUP_TIMEOUT.as_secs()
        ),
        Err(RecvTimeoutError::Disconnected) => bail!("the browser output could not be read"),
    }
}
