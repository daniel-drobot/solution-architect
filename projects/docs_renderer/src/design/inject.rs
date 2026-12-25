use serde_json::{Map, Value, json};

use super::css::{font_stack, root_variables, tailwind_theme};
use super::tokens::{DesignSystem, Token, Typography};

const INJECT_SCRIPT: &str = include_str!("scripts/inject.js");

pub fn page_script(design: &DesignSystem) -> String {
    let payload = json!({
        "variables": format!("@layer design-tokens {{\n{}}}\n", root_variables(design)),
        "tailwindTheme": tailwind_theme(design),
        "tailwindPreset": tailwind_preset(design),
    });
    format!("(() => {{\n{INJECT_SCRIPT}\ninjectDesign({payload});\n}})();")
}

fn tailwind_preset(design: &DesignSystem) -> Value {
    json!({
        "theme": {
            "extend": {
                "colors": object(&design.colors),
                "borderRadius": object(&design.rounded),
                "padding": object(&design.spacing),
                "margin": object(&design.spacing),
                "gap": object(&design.spacing),
                "space": object(&design.spacing),
                "fontFamily": font_families(&design.typography),
                "fontSize": font_sizes(&design.typography),
            }
        }
    })
}

fn object(tokens: &[Token]) -> Map<String, Value> {
    tokens
        .iter()
        .map(|token| (token.name.clone(), json!(token.value)))
        .collect()
}

fn font_families(typography: &[Typography]) -> Map<String, Value> {
    typography
        .iter()
        .filter_map(|token| {
            let family = token.family.as_deref()?;
            Some((token.name.clone(), json!([font_stack(family)])))
        })
        .collect()
}

fn font_sizes(typography: &[Typography]) -> Map<String, Value> {
    typography
        .iter()
        .filter_map(|token| {
            let size = token.size.as_deref()?;
            let details: Map<String, Value> = [
                ("lineHeight", &token.line_height),
                ("letterSpacing", &token.letter_spacing),
                ("fontWeight", &token.weight),
            ]
            .into_iter()
            .filter_map(|(property, value)| Some((property.to_owned(), json!(value.as_ref()?))))
            .collect();
            Some((token.name.clone(), json!([size, details])))
        })
        .collect()
}
