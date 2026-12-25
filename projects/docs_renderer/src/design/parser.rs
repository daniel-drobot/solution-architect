use std::collections::HashSet;

use anyhow::{Context, Result, bail};
use comrak::nodes::NodeValue;
use comrak::{Arena, Options, parse_document};
use serde_yaml_ng::{Mapping, Value};

use super::tokens::{DesignSystem, Token, Typography};

const TOKEN_GROUPS: [&str; 4] = ["colors", "typography", "rounded", "spacing"];
const TYPOGRAPHY_PROPERTIES: [&str; 7] = [
    "fontFamily",
    "fontSize",
    "fontWeight",
    "lineHeight",
    "letterSpacing",
    "fontFeature",
    "fontVariation",
];
const MAX_DEPTH: usize = 20;

pub fn parse(source: &str) -> Result<DesignSystem> {
    let tree = TokenTree(merge_blocks(&yaml_blocks(source))?);
    Ok(DesignSystem {
        colors: tree.tokens("colors")?,
        typography: tree.typography()?,
        rounded: tree.tokens("rounded")?,
        spacing: tree.tokens("spacing")?,
    })
}

fn yaml_blocks(source: &str) -> Vec<String> {
    let mut options = Options::default();
    options.extension.front_matter_delimiter = Some("---".to_owned());

    let arena = Arena::new();
    parse_document(&arena, source, &options)
        .children()
        .filter_map(|node| match &node.data().value {
            NodeValue::FrontMatter(block) => {
                Some(block.trim().trim_matches('-').trim_end().to_owned())
            }
            NodeValue::CodeBlock(block) if matches!(block.info.trim(), "yaml" | "yml") => {
                Some(block.literal.clone())
            }
            _ => None,
        })
        .collect()
}

fn merge_blocks(blocks: &[String]) -> Result<Mapping> {
    let mut tree = Mapping::new();
    for block in blocks {
        let value: Value = serde_yaml_ng::from_str(block).context("cannot parse a YAML block")?;
        let Value::Mapping(mapping) = value else {
            continue;
        };
        for (key, value) in mapping {
            let group = key.as_str().filter(|key| TOKEN_GROUPS.contains(key));
            if let Some(group) = group
                && tree.contains_key(group)
            {
                bail!("`{group}` is defined more than once");
            }
            tree.insert(key, value);
        }
    }
    Ok(tree)
}

struct TokenTree(Mapping);

impl TokenTree {
    fn tokens(&self, group: &str) -> Result<Vec<Token>> {
        let mut leaves = Vec::new();
        if let Some(mapping) = self.group(group)? {
            collect_leaves(mapping, group, &|_| false, 0, &mut leaves)?;
        }

        let mut tokens = Vec::with_capacity(leaves.len());
        for (path, value) in leaves {
            let value = self.resolve(value, &path)?;
            tokens.push(Token {
                name: token_name(&path),
                value,
            });
        }
        ensure_unique(group, tokens.iter().map(|token| token.name.as_str()))?;
        Ok(tokens)
    }

    fn typography(&self) -> Result<Vec<Typography>> {
        let group = "typography";
        let mut leaves = Vec::new();
        if let Some(mapping) = self.group(group)? {
            collect_leaves(mapping, group, &is_typography, 0, &mut leaves)?;
        }

        let mut tokens = Vec::with_capacity(leaves.len());
        for (path, value) in leaves {
            if !is_typography(value) {
                bail!("`{path}` must be a map with properties such as fontFamily and fontSize");
            }
            let property = |name: &str| {
                value
                    .get(name)
                    .map(|value| self.resolve(value, &format!("{path}.{name}")))
                    .transpose()
            };
            tokens.push(Typography {
                name: token_name(&path),
                family: property("fontFamily")?,
                size: property("fontSize")?,
                weight: property("fontWeight")?,
                line_height: property("lineHeight")?,
                letter_spacing: property("letterSpacing")?,
                features: property("fontFeature")?,
                variations: property("fontVariation")?,
            });
        }
        ensure_unique(group, tokens.iter().map(|token| token.name.as_str()))?;
        Ok(tokens)
    }

    fn group(&self, name: &str) -> Result<Option<&Mapping>> {
        match self.0.get(name) {
            None | Some(Value::Null) => Ok(None),
            Some(Value::Mapping(mapping)) => Ok(Some(mapping)),
            Some(_) => bail!("`{name}` must be a map of tokens"),
        }
    }

    fn resolve(&self, value: &Value, path: &str) -> Result<String> {
        let mut current = value;
        for _ in 0..MAX_DEPTH {
            let text = scalar(current)
                .with_context(|| format!("`{path}` must be a single value, not a group"))?;
            let Some(reference) = text
                .strip_prefix('{')
                .and_then(|text| text.strip_suffix('}'))
            else {
                if text.is_empty() || text.contains([';', '{', '}', '<', '>']) {
                    bail!("`{path}` has an invalid value: {text:?}");
                }
                return Ok(text);
            };
            current = self
                .lookup(reference.trim())
                .with_context(|| format!("`{path}` refers to unknown token `{reference}`"))?;
        }
        bail!("`{path}` has a circular reference")
    }

    fn lookup(&self, reference: &str) -> Option<&Value> {
        let mut segments = reference.split('.');
        let root = self.0.get(segments.next()?)?;
        segments.try_fold(root, |value, segment| match value {
            Value::Mapping(mapping) => mapping
                .iter()
                .find(|(key, _)| scalar(key).as_deref() == Some(segment))
                .map(|(_, value)| value),
            _ => None,
        })
    }
}

fn collect_leaves<'a>(
    mapping: &'a Mapping,
    prefix: &str,
    is_leaf: &dyn Fn(&Value) -> bool,
    depth: usize,
    leaves: &mut Vec<(String, &'a Value)>,
) -> Result<()> {
    if depth > MAX_DEPTH {
        bail!("`{prefix}` is nested more than {MAX_DEPTH} levels deep");
    }
    for (key, value) in mapping {
        let key = scalar(key).with_context(|| format!("`{prefix}` has an invalid token name"))?;
        let path = format!("{prefix}.{key}");
        match value {
            Value::Mapping(group) if !is_leaf(value) => {
                collect_leaves(group, &path, is_leaf, depth + 1, leaves)?;
            }
            _ => leaves.push((path, value)),
        }
    }
    Ok(())
}

fn is_typography(value: &Value) -> bool {
    TYPOGRAPHY_PROPERTIES
        .iter()
        .any(|property| value.get(property).is_some())
}

fn scalar(value: &Value) -> Option<String> {
    match value {
        Value::String(text) => Some(text.trim().to_owned()),
        Value::Number(number) => Some(number.to_string()),
        _ => None,
    }
}

fn token_name(path: &str) -> String {
    path.split_once('.')
        .map_or(path, |(_, name)| name)
        .chars()
        .map(|character| match character {
            '_' | '-' => character,
            _ if character.is_alphanumeric() => character,
            _ => '-',
        })
        .collect()
}

fn ensure_unique<'a>(group: &str, names: impl Iterator<Item = &'a str>) -> Result<()> {
    let mut seen = HashSet::new();
    for name in names {
        if !seen.insert(name) {
            bail!("two tokens in `{group}` end up with the same name `{name}`");
        }
    }
    Ok(())
}
