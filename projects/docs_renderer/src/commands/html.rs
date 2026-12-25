use std::path::PathBuf;

use anyhow::{Context, Result};
use clap::{Args, ValueEnum};
use url::Url;

use super::report_failed_resources;
use crate::browser::{Browser, ImageFormat, PageRequest, PdfLayout, Viewport};
use crate::cli::BrowserArgs;
use crate::design::{DesignSystem, page_script};
use crate::output::{self, OutputFormat};

#[derive(Debug, Args)]
pub struct HtmlArgs {
    #[arg(value_name = "FILE", help = "HTML file to render")]
    input: PathBuf,

    #[arg(
        short,
        long,
        value_name = "FILE",
        help = "Output file; the extension picks PNG, JPEG or PDF [default: input name with .png]"
    )]
    output: Option<PathBuf>,

    #[arg(
        long,
        value_name = "FILE",
        help = "DESIGN.md whose tokens are exposed as CSS variables and Tailwind classes"
    )]
    design: Option<PathBuf>,

    #[arg(
        long,
        default_value_t = 1440,
        value_parser = clap::value_parser!(u32).range(1..=10000),
        help = "Viewport width in CSS pixels"
    )]
    width: u32,

    #[arg(
        long,
        default_value_t = 900,
        value_parser = clap::value_parser!(u32).range(1..=10000),
        help = "Viewport height in CSS pixels; images grow to fit taller pages"
    )]
    height: u32,

    #[arg(
        long,
        default_value_t = 2,
        value_parser = clap::value_parser!(u8).range(1..=4),
        help = "Image pixels per CSS pixel"
    )]
    scale: u8,

    #[arg(
        long,
        default_value_t = 90,
        value_parser = clap::value_parser!(u32).range(1..=100),
        help = "JPEG quality"
    )]
    quality: u32,

    #[arg(
        long,
        value_enum,
        default_value_t = Paper::A4,
        help = "PDF page size; a size set by the page's own @page rule wins over a4 and letter"
    )]
    paper: Paper,

    #[command(flatten)]
    browser: BrowserArgs,
}

#[derive(Debug, Clone, Copy, ValueEnum)]
enum Paper {
    A4,
    Letter,
    #[value(help = "One page that fits the whole document as it looks on screen")]
    Full,
}

impl From<Paper> for PdfLayout {
    fn from(paper: Paper) -> Self {
        match paper {
            Paper::A4 => Self::A4,
            Paper::Letter => Self::Letter,
            Paper::Full => Self::SinglePage,
        }
    }
}

pub fn run(args: &HtmlArgs) -> Result<PathBuf> {
    let output = args
        .output
        .clone()
        .unwrap_or_else(|| args.input.with_extension("png"));
    let format = OutputFormat::from_path(&output)?;

    let input = args
        .input
        .canonicalize()
        .with_context(|| format!("cannot read {}", args.input.display()))?;
    let url = Url::from_file_path(&input)
        .ok()
        .with_context(|| format!("cannot turn {} into a URL", input.display()))?;

    let script = args
        .design
        .as_deref()
        .map(DesignSystem::load)
        .transpose()?
        .map(|design| page_script(&design));

    let browser = Browser::launch(args.browser.browser.as_deref(), args.browser.timeout())?;
    let page = browser.open(&PageRequest {
        url: &url,
        viewport: Viewport {
            width: args.width,
            height: args.height,
            scale: args.scale,
        },
        script: script.as_deref(),
    })?;
    report_failed_resources(page.failed_resources());

    let bytes = match format {
        OutputFormat::Png => page.screenshot(ImageFormat::Png)?,
        OutputFormat::Jpeg => page.screenshot(ImageFormat::Jpeg {
            quality: args.quality,
        })?,
        OutputFormat::Pdf => page.pdf(args.paper.into())?,
    };
    output::write(&output, &bytes)?;

    Ok(output)
}
