(() => {
  const failures = new Set();
  window.__docsRendererFailures = failures;
  window.addEventListener(
    "error",
    ({ target }) => {
      if (target instanceof Element) {
        const url = target.currentSrc || target.src || target.href;
        if (typeof url === "string" && url) failures.add(url);
      }
    },
    true,
  );
})();
