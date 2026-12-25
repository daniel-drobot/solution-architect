use comrak::Arena;
use comrak::nodes::{Node, NodeValue};

const SLIDE_START: &str = "<section class=\"slide\">\n";
const SLIDE_END: &str = "</section>\n";

pub fn split<'a>(arena: &'a Arena<'a>, root: Node<'a>) {
    let raw = |html: String| arena.alloc(NodeValue::Raw(html).into());

    let separators: Vec<Node<'a>> = root
        .children()
        .filter(|node| matches!(node.data().value, NodeValue::ThematicBreak(_)))
        .collect();
    for separator in separators {
        separator.insert_before(raw(format!("{SLIDE_END}{SLIDE_START}")));
        separator.detach();
    }

    root.prepend(raw(SLIDE_START.to_owned()));
    root.append(raw(SLIDE_END.to_owned()));
}
