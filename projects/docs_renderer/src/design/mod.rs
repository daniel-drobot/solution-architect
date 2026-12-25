mod css;
mod inject;
mod parser;
mod tokens;

use std::fs;
use std::path::Path;

use anyhow::{Context, Result};

pub use css::{font_stack, primary_family, root_variables};
pub use inject::page_script;
pub use tokens::{DesignSystem, Typography};

impl DesignSystem {
    pub fn load(path: &Path) -> Result<Self> {
        let source =
            fs::read_to_string(path).with_context(|| format!("cannot read {}", path.display()))?;
        let design = parser::parse(&source)
            .with_context(|| format!("invalid design system in {}", path.display()))?;
        if design.is_empty() {
            eprintln!(
                "warning: {} has no design tokens in YAML, so it changes nothing",
                path.display()
            );
        }
        Ok(design)
    }
}
