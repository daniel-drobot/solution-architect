use std::fs;
use std::io::Write;
use std::path::{Path, PathBuf};

use anyhow::{Context, Result, bail};
use clap::{Args, ValueEnum};
use tempfile::NamedTempFile;
use url::Url;

use super::report_failed_resources;
use crate::browser::{Browser, PageRequest, PdfLayout, Viewport};
use crate::cli::BrowserArgs;
use crate::design::DesignSystem;
use crate::markdown::{self, Layout};
use crate::output::{self, OutputFormat};

#[derive(Debug, Args)]
pub struct MdArgs {
    #[arg(value_name = "FILE", help = "Markdown file to render")]
    input: PathBuf,

    #[arg(
        short,
        long,
        value_name = "FILE",
        help = "Output PDF [default: input name with .pdf]"
    )]
    output: Option<PathBuf>,

    #[arg(
        long,
        value_name = "FILE",
        help = "DESIGN.md that sets the fonts, colors and shapes of the document"
    )]
    design: Option<PathBuf>,

    #[arg(long, value_enum, default_value_t = LayoutArg::Document, help = "Page layout")]
    layout: LayoutArg,

    #[command(flatten)]
    browser: BrowserArgs,
}

#[derive(Debug, Clone, Copy, ValueEnum)]
enum LayoutArg {
    #[value(help = "A4 pages with page numbers")]
    Document,
    #[value(help = "16:9 slides, separated by --- lines")]
    Slides,
}

impl From<LayoutArg> for Layout {
    fn from(layout: LayoutArg) -> Self {
        match layout {
            LayoutArg::Document => Self::Document,
            LayoutArg::Slides => Self::Slides,
        }
    }
}

pub fn run(args: &MdArgs) -> Result<PathBuf> {
    let output = args
        .output
        .clone()
        .unwrap_or_else(|| args.input.with_extension("pdf"));
    if OutputFormat::from_path(&output)? != OutputFormat::Pdf {
        bail!("Markdown can only be rendered to PDF, so the output needs a .pdf extension");
    }

    let source = fs::read_to_string(&args.input)
        .with_context(|| format!("cannot read {}", args.input.display()))?;
    let design = args
        .design
        .as_deref()
        .map(DesignSystem::load)
        .transpose()?
        .unwrap_or_default();

    let html = markdown::to_html(
        &source,
        &design,
        args.layout.into(),
        &base_url(&args.input)?,
    )?;
    let (_file, url) = write_temporary_page(&html)?;

    let browser = Browser::launch(args.browser.browser.as_deref(), args.browser.timeout())?;
    let page = browser.open(&PageRequest {
        url: &url,
        viewport: Viewport::default(),
        script: None,
    })?;
    report_failed_resources(page.failed_resources());
    output::write(&output, &page.pdf(PdfLayout::A4)?)?;

    Ok(output)
}

fn base_url(input: &Path) -> Result<Url> {
    let input = input
        .canonicalize()
        .with_context(|| format!("cannot read {}", input.display()))?;
    input
        .parent()
        .and_then(|directory| Url::from_directory_path(directory).ok())
        .with_context(|| {
            format!(
                "cannot turn the directory of {} into a URL",
                input.display()
            )
        })
}

fn write_temporary_page(html: &str) -> Result<(NamedTempFile, Url)> {
    let mut file = tempfile::Builder::new()
        .prefix("docs_renderer-")
        .suffix(".html")
        .tempfile()
        .context("cannot create a temporary file")?;
    file.write_all(html.as_bytes())
        .context("cannot write the temporary page")?;
    let url = Url::from_file_path(file.path())
        .ok()
        .context("cannot turn the temporary page path into a URL")?;
    Ok((file, url))
}
