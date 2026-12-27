export const isShortcut = ({ target, metaKey, ctrlKey, altKey }: KeyboardEvent) =>
  !metaKey &&
  !ctrlKey &&
  !altKey &&
  !(
    target instanceof HTMLElement &&
    (target.isContentEditable || target.closest('input, textarea, select, dialog[open]') !== null)
  )
