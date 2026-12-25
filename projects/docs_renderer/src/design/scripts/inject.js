function injectDesign({ variables, tailwindTheme, tailwindPreset }) {
  const createStyle = (css, type) => {
    const style = document.createElement("style");
    if (type) style.type = type;
    style.textContent = css;
    return style;
  };

  const installStyles = () => {
    if (!document.head) return false;
    document.head.prepend(
      createStyle(variables),
      createStyle(tailwindTheme, "text/tailwindcss"),
    );
    return true;
  };

  if (!installStyles()) {
    const observer = new MutationObserver(() => {
      if (installStyles()) observer.disconnect();
    });
    observer.observe(document, { childList: true, subtree: true });
  }

  window.addEventListener("load", () => {
    const tailwind = window.tailwind;
    if (!tailwind || !("config" in tailwind)) return;
    const config = tailwind.config ?? {};
    tailwind.config = {
      ...config,
      presets: [tailwindPreset, ...(config.presets ?? [])],
    };
  });
}
