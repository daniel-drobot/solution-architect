use std::collections::BTreeSet;
use std::fmt::Write;

use url::Url;

use super::Layout;
use crate::design::{DesignSystem, Typography, font_stack, primary_family, root_variables};

const BASE_STYLES: &str = include_str!("styles/base.css");
const DOCUMENT_STYLES: &str = include_str!("styles/document.css");
const SLIDES_STYLES: &str = include_str!("styles/slides.css");
const GOOGLE_FONTS_URL: &str = "https://fonts.googleapis.com/css";
const FONT_VARIANTS: &str = "400,400italic,500,600,700,700italic";

const SURFACE: &[&str] = &["surface", "background", "light-surface", "light-background"];
const TEXT: &[&str] = &[
    "on-surface",
    "on-background",
    "text",
    "foreground",
    "light-on-surface",
    "light-text",
];
const PRIMARY: &[&str] = &["primary", "accent", "light-primary"];
const BORDER: &[&str] = &["outline-variant", "border", "outline", "light-outline"];
const MUTED: &[&str] = &[
    "on-surface-variant",
    "text-muted",
    "muted",
    "light-on-surface-variant",
];

const BODY: &[&str] = &["body-md", "body", "body-lg", "body-sm"];
const CODE: &[&str] = &["code", "code-md", "mono", "body-mono", "label-mono"];
const HEADINGS: [(&str, &[&str]); 3] = [
    (
        "h1",
        &[
            "h1",
            "headline-lg",
            "headline-display",
            "display",
            "heading-lg",
        ],
    ),
    ("h2", &["h2", "headline-md", "heading-md", "title-lg"]),
    (
        "h3",
        &["h3", "headline-sm", "heading-sm", "title-md", "title-sm"],
    ),
];

pub fn stylesheet(design: &DesignSystem, layout: Layout) -> String {
    let layout_styles = match layout {
        Layout::Document => DOCUMENT_STYLES,
        Layout::Slides => SLIDES_STYLES,
    };
    [
        root_variables(design),
        theme_variables(design, layout),
        page_background(design),
        BASE_STYLES.to_owned(),
        layout_styles.to_owned(),
    ]
    .join("\n")
}

pub fn web_fonts(design: &DesignSystem) -> Vec<Url> {
    let families: BTreeSet<&str> = std::iter::once(BODY)
        .chain(std::iter::once(CODE))
        .chain(HEADINGS.iter().map(|(_, names)| *names))
        .filter_map(|names| design.typography(names)?.family.as_deref())
        .filter_map(primary_family)
        .collect();

    families
        .into_iter()
        .filter_map(|family| {
            let query = format!("{family}:{FONT_VARIANTS}");
            Url::parse_with_params(GOOGLE_FONTS_URL, [("family", query)]).ok()
        })
        .collect()
}

fn page_background(design: &DesignSystem) -> String {
    design.color(SURFACE).map_or_else(String::new, |surface| {
        format!("@page {{ background: {surface}; }}\n")
    })
}

fn theme_variables(design: &DesignSystem, layout: Layout) -> String {
    let mut variables = Variables::default();

    variables.set("surface", design.color(SURFACE));
    variables.set("text", design.color(TEXT));
    variables.set("primary", design.color(PRIMARY));
    variables.set("border", design.color(BORDER));
    variables.set("muted", design.color(MUTED));
    variables.set("radius", design.radius(&["md", "DEFAULT", "sm", "lg"]));

    if let Some(code) = design.typography(CODE) {
        variables.set_font("code", code);
    }
    if let Some(body) = design.typography(BODY) {
        variables.set_font("body", body);
        variables.set_text("body", body, layout);
    }
    for (role, names) in HEADINGS {
        if let Some(heading) = design.typography(names) {
            variables.set_font(role, heading);
            variables.set_text(role, heading, layout);
        }
    }
    variables.into_css()
}

#[derive(Default)]
struct Variables(String);

impl Variables {
    fn set(&mut self, name: &str, value: Option<&str>) {
        if let Some(value) = value {
            let _ = writeln!(self.0, "  --doc-{name}: {value};");
        }
    }

    fn set_font(&mut self, role: &str, typography: &Typography) {
        let family = typography.family.as_deref().map(font_stack);
        self.set(&format!("{role}-font"), family.as_deref());
        self.set(&format!("{role}-features"), typography.features.as_deref());
        self.set(
            &format!("{role}-variations"),
            typography.variations.as_deref(),
        );
    }

    fn set_text(&mut self, role: &str, typography: &Typography, layout: Layout) {
        self.set(&format!("{role}-weight"), typography.weight.as_deref());
        self.set(
            &format!("{role}-letter-spacing"),
            typography.letter_spacing.as_deref(),
        );
        if layout == Layout::Document {
            self.set(&format!("{role}-size"), typography.size.as_deref());
            self.set(
                &format!("{role}-line-height"),
                typography.line_height.as_deref(),
            );
        }
    }

    fn into_css(self) -> String {
        format!(":root {{\n{}}}\n", self.0)
    }
}
