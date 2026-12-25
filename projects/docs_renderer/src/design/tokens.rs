#[derive(Debug, Default)]
pub struct DesignSystem {
    pub colors: Vec<Token>,
    pub typography: Vec<Typography>,
    pub rounded: Vec<Token>,
    pub spacing: Vec<Token>,
}

#[derive(Debug)]
pub struct Token {
    pub name: String,
    pub value: String,
}

#[derive(Debug, Default)]
pub struct Typography {
    pub name: String,
    pub family: Option<String>,
    pub size: Option<String>,
    pub weight: Option<String>,
    pub line_height: Option<String>,
    pub letter_spacing: Option<String>,
    pub features: Option<String>,
    pub variations: Option<String>,
}

impl DesignSystem {
    pub fn is_empty(&self) -> bool {
        self.colors.is_empty()
            && self.typography.is_empty()
            && self.rounded.is_empty()
            && self.spacing.is_empty()
    }

    pub fn color(&self, names: &[&str]) -> Option<&str> {
        find(&self.colors, names)
    }

    pub fn radius(&self, names: &[&str]) -> Option<&str> {
        find(&self.rounded, names)
    }

    pub fn typography(&self, names: &[&str]) -> Option<&Typography> {
        names
            .iter()
            .find_map(|name| self.typography.iter().find(|token| token.name == *name))
    }
}

fn find<'a>(tokens: &'a [Token], names: &[&str]) -> Option<&'a str> {
    names.iter().find_map(|name| {
        tokens
            .iter()
            .find(|token| token.name == *name)
            .map(|token| token.value.as_str())
    })
}
