use std::path::PathBuf;
use std::time::Duration;

use anyhow::Result;
use clap::{Args, Parser, Subcommand};

use crate::browser::{Browser, LaunchRequest};
use crate::commands::html::HtmlArgs;
use crate::commands::md::MdArgs;

#[derive(Debug, Parser)]
#[command(
    version,
    about = "Render HTML and Markdown documents to images and PDF"
)]
pub struct Cli {
    #[command(subcommand)]
    pub command: Command,
}

#[derive(Debug, Subcommand)]
pub enum Command {
    #[command(about = "Render an HTML file to PNG, JPEG or PDF")]
    Html(HtmlArgs),
    #[command(about = "Render a Markdown file to PDF")]
    Md(MdArgs),
}

#[derive(Debug, Args)]
pub struct BrowserArgs {
    #[arg(
        long,
        env = "DOCS_RENDERER_BROWSER",
        value_name = "PATH",
        help = "Chromium-based browser executable [default: auto-detected]"
    )]
    browser: Option<PathBuf>,

    #[arg(
        long,
        default_value_t = 30,
        value_name = "SECONDS",
        value_parser = clap::value_parser!(u64).range(1..=600),
        help = "How long to wait for the page and its remote assets"
    )]
    timeout: u64,

    #[arg(
        long,
        help = "Run the browser without its sandbox, for containers and root users; only for trusted pages"
    )]
    no_sandbox: bool,
}

impl BrowserArgs {
    pub fn launch(&self) -> Result<Browser> {
        Browser::launch(&LaunchRequest {
            executable: self.browser.as_deref(),
            sandbox: !self.no_sandbox,
            timeout: Duration::from_secs(self.timeout),
        })
    }
}
