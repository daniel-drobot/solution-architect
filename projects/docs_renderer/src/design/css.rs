use std::fmt::Write;

use super::tokens::{DesignSystem, Token, Typography};

const GENERIC_FAMILIES: [&str; 12] = [
    "serif",
    "sans-serif",
    "monospace",
    "cursive",
    "fantasy",
    "system-ui",
    "ui-serif",
    "ui-sans-serif",
    "ui-monospace",
    "ui-rounded",
    "-apple-system",
    "BlinkMacSystemFont",
];

pub fn root_variables(design: &DesignSystem) -> String {
    format!(
        ":root {{\n{}{}}}\n",
        shared_variables(design),
        variables("spacing", &design.spacing)
    )
}

pub fn tailwind_theme(design: &DesignSystem) -> String {
    let spacing: String = ["padding", "margin", "gap", "space"]
        .iter()
        .map(|namespace| variables(namespace, &design.spacing))
        .collect();
    format!("@theme {{\n{}{spacing}}}\n", shared_variables(design))
}

pub fn font_stack(family: &str) -> String {
    let families = families(family);
    let mut stack: Vec<String> = families
        .iter()
        .map(|name| {
            if is_generic(name) {
                (*name).to_owned()
            } else {
                format!("\"{name}\"")
            }
        })
        .collect();
    if !families.iter().any(|name| is_generic(name)) {
        stack.push(fallback_family(family).to_owned());
    }
    stack.join(", ")
}

pub fn primary_family(family: &str) -> Option<&str> {
    families(family)
        .into_iter()
        .next()
        .filter(|name| !is_generic(name))
}

fn families(family: &str) -> Vec<&str> {
    family
        .split(',')
        .map(|name| name.trim().trim_matches(['"', '\'']))
        .filter(|name| !name.is_empty())
        .collect()
}

fn is_generic(family: &str) -> bool {
    GENERIC_FAMILIES.contains(&family)
}

fn fallback_family(family: &str) -> &'static str {
    let family = family.to_lowercase();
    if family.contains("mono") || family.contains("code") {
        "monospace"
    } else if family.contains("serif") && !family.contains("sans") {
        "serif"
    } else {
        "sans-serif"
    }
}

fn shared_variables(design: &DesignSystem) -> String {
    let typography: String = design.typography.iter().map(typography_variables).collect();
    variables("color", &design.colors) + &variables("radius", &design.rounded) + &typography
}

fn variables(namespace: &str, tokens: &[Token]) -> String {
    tokens.iter().fold(String::new(), |mut css, token| {
        let _ = writeln!(css, "  --{namespace}-{}: {};", token.name, token.value);
        css
    })
}

fn typography_variables(token: &Typography) -> String {
    let name = &token.name;
    let family = token.family.as_deref().map(font_stack);
    [
        (format!("--font-{name}"), family.as_ref()),
        (format!("--text-{name}"), token.size.as_ref()),
        (
            format!("--text-{name}--line-height"),
            token.line_height.as_ref(),
        ),
        (
            format!("--text-{name}--letter-spacing"),
            token.letter_spacing.as_ref(),
        ),
        (format!("--text-{name}--font-weight"), token.weight.as_ref()),
    ]
    .iter()
    .filter_map(|(variable, value)| Some(format!("  {variable}: {};\n", (*value)?)))
    .collect()
}
