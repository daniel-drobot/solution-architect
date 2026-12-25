mod headings;
mod parser;
mod slides;
mod template;
mod theme;

use anyhow::Result;
use url::Url;

use crate::design::DesignSystem;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Layout {
    Document,
    Slides,
}

pub fn to_html(source: &str, design: &DesignSystem, layout: Layout, base: &Url) -> Result<String> {
    let content = parser::parse(source, layout)?;
    let stylesheet = theme::stylesheet(design, layout);
    Ok(template::page(&template::Page {
        title: content.title.as_deref().unwrap_or("Document"),
        body: &content.html,
        stylesheet: &stylesheet,
        fonts: &theme::web_fonts(design),
        base,
    }))
}
