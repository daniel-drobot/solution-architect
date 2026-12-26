# C4 architecture templates

Start with [the system context](system-context.md). Follow one user goal
through the architecture. Stop when the reader can answer their question.

1. [System context](system-context.md) — Who uses the system and why?
2. [Containers](system-context.md#containers) — Which applications and
   data stores work together? Describe [each container][container].
3. [Components][components] — How does that container divide its work?
   Describe [each component][component] that needs more detail.
4. [Code][code] — How does that component implement a critical rule?
   Explain [the relevant abstraction][abstraction].

[container]: containers/{container}/{container-name}.md
[components]: containers/{container}/{container-name}.md#components
[component]: containers/{container}/components/{component}/{component}.md
[code]: containers/{container}/components/{component}/{component}.md#code
[abstraction]: containers/{container}/components/{component}/code/{abstraction}.md

## Adapt the templates

1. Copy the tree for one software system. Replace text in braces and repeat
   table rows as needed. Use the same names in the prose, tables and diagrams.
2. Copy a folder for each container or component you want to describe.
   Rename files and folders using lowercase, hyphenated names. Update both
   the parent links and the links back to the parent.
3. Keep the system context and container overview. Add component and code
   views only where they clarify a design choice. Remove unused sections,
   links and folders. A database may need just a row in the container table.

For example, the **Orders API** container could live in
`containers/orders-api/orders-api.md`. Its **Pricing** component would use
`components/pricing/pricing.md` inside that folder. A rounding rule worth
explaining could live in `code/money.md` inside `pricing/`.

## Maintain the diagrams

Each figure has an editable HTML file and a matching PNG preview. The
starter layouts illustrate possible relationships. Change the elements and
arrows to match your system. Keep each pair together in the page's
`diagrams/` folder. Use `code/diagrams/` for any extra detail specific to
one abstraction.

Edit the SVG labels and shapes in the HTML source. Then render the saved
file with the `docs-renderer` skill, at the SVG's width and height, to
replace the preview next to it.

Give each diagram a title, a boundary where needed and a key. Label arrows
with specific actions such as “Submits order”. Include protocols between
containers. Keep the context view understandable to a business reader.

See Simon Brown’s [C4 model](https://c4model.com/) and
[diagram notation guidance](https://c4model.com/diagrams/notation).
