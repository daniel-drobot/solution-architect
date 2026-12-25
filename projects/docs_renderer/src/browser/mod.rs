mod activity;
mod locate;
mod page;
mod process;

use std::path::Path;
use std::time::Duration;

use anyhow::{Context, Result};
use url::Url;

use process::BrowserProcess;

pub use page::{ImageFormat, LoadedPage, PdfLayout};

const PROTOCOL_GRACE_PERIOD: Duration = Duration::from_secs(60);

#[derive(Debug, Clone, Copy)]
pub struct Viewport {
    pub width: u32,
    pub height: u32,
    pub scale: u8,
}

impl Default for Viewport {
    fn default() -> Self {
        Self {
            width: 1280,
            height: 720,
            scale: 1,
        }
    }
}

#[derive(Debug)]
pub struct PageRequest<'a> {
    pub url: &'a Url,
    pub viewport: Viewport,
    pub script: Option<&'a str>,
}

#[derive(Debug)]
pub struct LaunchRequest<'a> {
    pub executable: Option<&'a Path>,
    pub sandbox: bool,
    pub timeout: Duration,
}

pub struct Browser {
    inner: headless_chrome::Browser,
    _process: BrowserProcess,
    timeout: Duration,
}

impl Browser {
    pub fn launch(request: &LaunchRequest) -> Result<Self> {
        let executable = locate::executable(request.executable)?;
        let (process, address) =
            BrowserProcess::start(&executable, request.sandbox).with_context(|| {
                let hint = if cfg!(target_os = "linux") && request.sandbox {
                    " (in a container or as root, add --no-sandbox)"
                } else {
                    ""
                };
                format!("cannot start the browser at {}{hint}", executable.display())
            })?;
        let inner = headless_chrome::Browser::connect_with_timeout(
            address,
            request.timeout + PROTOCOL_GRACE_PERIOD,
        )
        .context("cannot connect to the browser")?;

        Ok(Self {
            inner,
            _process: process,
            timeout: request.timeout,
        })
    }

    pub fn open(&self, request: &PageRequest) -> Result<LoadedPage> {
        let tab = self.inner.new_tab().context("cannot open a browser page")?;
        LoadedPage::load(tab, request, self.timeout)
    }
}
