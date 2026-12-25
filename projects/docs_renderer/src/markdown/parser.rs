use anyhow::{Context, Result};
use comrak::options::Plugins;
use comrak::plugins::syntect::SyntectAdapter;
use comrak::{Arena, Options, format_html_with_plugins, parse_document};

use super::{Layout, headings, slides};

const CODE_THEME: &str = "InspiredGitHub";

pub struct Content {
    pub html: String,
    pub title: Option<String>,
}

pub fn parse(source: &str, layout: Layout) -> Result<Content> {
    let options = options(layout);
    let arena = Arena::new();
    let root = parse_document(&arena, source, &options);

    let title = headings::add_anchors(&arena, root);
    if layout == Layout::Slides {
        slides::split(&arena, root);
    }

    let highlighter = SyntectAdapter::new(Some(CODE_THEME));
    let mut plugins = Plugins::default();
    plugins.render.codefence_syntax_highlighter = Some(&highlighter);

    let mut html = String::new();
    format_html_with_plugins(root, &options, &mut html, &plugins)
        .context("cannot convert the Markdown to HTML")?;
    Ok(Content { html, title })
}

fn options(layout: Layout) -> Options<'static> {
    let mut options = Options::default();
    options.extension.table = true;
    options.extension.strikethrough = true;
    options.extension.tasklist = true;
    options.extension.autolink = true;
    options.extension.footnotes = true;
    options.extension.alerts = true;
    options.extension.front_matter_delimiter = Some("---".to_owned());
    options.parse.ignore_setext = layout == Layout::Slides;
    options.render.r#unsafe = true;
    options
}
