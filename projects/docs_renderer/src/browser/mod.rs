mod activity;
mod locate;
mod page;

use std::ffi::OsStr;
use std::path::Path;
use std::time::Duration;

use anyhow::{Context, Result};
use headless_chrome::LaunchOptions;
use url::Url;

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

pub struct Browser {
    inner: headless_chrome::Browser,
    timeout: Duration,
}

impl Browser {
    pub fn launch(executable: Option<&Path>, timeout: Duration) -> Result<Self> {
        let executable = locate::executable(executable)?;
        let options = LaunchOptions::default_builder()
            .path(Some(executable.clone()))
            .args(vec![OsStr::new("--hide-scrollbars")])
            .idle_browser_timeout(timeout + PROTOCOL_GRACE_PERIOD)
            .build()
            .context("invalid browser launch options")?;
        let inner = headless_chrome::Browser::new(options)
            .with_context(|| format!("cannot start the browser at {}", executable.display()))?;

        Ok(Self { inner, timeout })
    }

    pub fn open(&self, request: &PageRequest) -> Result<LoadedPage> {
        let tab = self.inner.new_tab().context("cannot open a browser page")?;
        LoadedPage::load(tab, request, self.timeout)
    }
}
