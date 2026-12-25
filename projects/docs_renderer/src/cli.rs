use std::path::PathBuf;
use std::time::Duration;

use clap::{Args, Parser, Subcommand};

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
    pub browser: Option<PathBuf>,

    #[arg(
        long,
        default_value_t = 30,
        value_name = "SECONDS",
        value_parser = clap::value_parser!(u64).range(1..=600),
        help = "How long to wait for the page and its remote assets"
    )]
    timeout: u64,
}

impl BrowserArgs {
    pub fn timeout(&self) -> Duration {
        Duration::from_secs(self.timeout)
    }
}
