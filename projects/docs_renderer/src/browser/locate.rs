use std::env;
use std::fs;
use std::path::{Path, PathBuf};

use anyhow::{Result, bail};
use headless_chrome::browser::default_executable;

const PLAYWRIGHT_EXECUTABLES: [&str; 6] = [
    "chrome-headless-shell",
    "chrome-headless-shell.exe",
    "headless_shell",
    "chrome",
    "chrome.exe",
    "Google Chrome for Testing",
];
const PLAYWRIGHT_SEARCH_DEPTH: usize = 5;

pub fn executable(explicit: Option<&Path>) -> Result<PathBuf> {
    if let Some(path) = explicit {
        if path.is_file() {
            return Ok(path.to_path_buf());
        }
        bail!("no browser found at {}", path.display());
    }

    if let Some(path) = default_executable().ok().or_else(playwright_executable) {
        return Ok(path);
    }

    bail!(
        "no Chromium-based browser found: install Chrome, Chromium or Edge, \
         or pass the executable with --browser"
    )
}

fn playwright_executable() -> Option<PathBuf> {
    let mut installs: Vec<(u32, PathBuf)> = playwright_caches()
        .iter()
        .flat_map(|cache| entries(cache))
        .filter_map(|path| Some((chromium_revision(&path)?, path)))
        .collect();
    installs.sort_by_key(|(revision, _)| std::cmp::Reverse(*revision));
    installs
        .iter()
        .find_map(|(_, path)| find_executable(path, PLAYWRIGHT_SEARCH_DEPTH))
}

fn playwright_caches() -> Vec<PathBuf> {
    let from_home = env::home_dir().into_iter().flat_map(|home| {
        [
            home.join("Library/Caches/ms-playwright"),
            home.join(".cache/ms-playwright"),
        ]
    });
    let from_app_data =
        env::var_os("LOCALAPPDATA").map(|directory| PathBuf::from(directory).join("ms-playwright"));
    env::var_os("PLAYWRIGHT_BROWSERS_PATH")
        .map(PathBuf::from)
        .into_iter()
        .chain(from_home)
        .chain(from_app_data)
        .collect()
}

fn chromium_revision(path: &Path) -> Option<u32> {
    let (product, revision) = path.file_name()?.to_str()?.rsplit_once('-')?;
    matches!(product, "chromium" | "chromium_headless_shell")
        .then(|| revision.parse().ok())
        .flatten()
}

fn find_executable(directory: &Path, depth: usize) -> Option<PathBuf> {
    let (directories, files): (Vec<_>, Vec<_>) = entries(directory)
        .into_iter()
        .partition(|path| path.is_dir());

    files
        .into_iter()
        .find(|path| {
            path.file_name()
                .and_then(|name| name.to_str())
                .is_some_and(|name| PLAYWRIGHT_EXECUTABLES.contains(&name))
        })
        .or_else(|| {
            let depth = depth.checked_sub(1)?;
            directories
                .iter()
                .find_map(|directory| find_executable(directory, depth))
        })
}

fn entries(directory: &Path) -> Vec<PathBuf> {
    fs::read_dir(directory)
        .into_iter()
        .flatten()
        .filter_map(|entry| Some(entry.ok()?.path()))
        .collect()
}
