use comrak::html::Anchorizer;
use comrak::nodes::{Node, NodeValue};
use comrak::{Arena, html};

pub fn add_anchors<'a>(arena: &'a Arena<'a>, root: Node<'a>) -> Option<String> {
    let mut anchorizer = Anchorizer::new();
    let mut title = None;

    let headings: Vec<Node<'a>> = root
        .descendants()
        .filter(|node| matches!(node.data().value, NodeValue::Heading(_)))
        .collect();
    for heading in headings {
        let explicit_id = take_explicit_id(heading);
        let text = plain_text(heading);
        let id = explicit_id.unwrap_or_else(|| anchorizer.anchorize(&text));

        let mut anchor = String::from("<a id=\"");
        let _ = html::escape(&mut anchor, &id);
        anchor.push_str("\"></a>");
        heading.prepend(arena.alloc(NodeValue::HtmlInline(anchor).into()));

        if title.is_none() && !text.trim().is_empty() {
            title = Some(text.trim().to_owned());
        }
    }
    title
}

fn take_explicit_id(heading: Node<'_>) -> Option<String> {
    let last = heading.last_child()?;
    let mut data = last.data_mut();
    let NodeValue::Text(text) = &mut data.value else {
        return None;
    };
    let start = text.rfind("{#")?;
    let id = text[start..]
        .trim_end()
        .strip_prefix("{#")?
        .strip_suffix('}')?
        .to_owned();
    let remaining = text[..start].trim_end().to_owned();
    *text = remaining.into();
    Some(id)
}

fn plain_text(node: Node<'_>) -> String {
    node.descendants()
        .filter_map(|node| match &node.data().value {
            NodeValue::Text(text) => Some(text.to_string()),
            NodeValue::Code(code) => Some(code.literal.clone()),
            NodeValue::SoftBreak | NodeValue::LineBreak => Some(" ".to_owned()),
            _ => None,
        })
        .collect()
}
