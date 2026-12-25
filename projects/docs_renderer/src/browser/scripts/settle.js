async function settlePage(timeoutMs) {
  const POLL_MS = 100;
  const QUIET_MS = 500;
  const root = document.documentElement;
  const deadline = performance.now() + timeoutMs;
  const failures = window.__docsRendererFailures ?? new Set();

  const isLoaded = () =>
    document.readyState === "complete" &&
    document.fonts.status === "loaded" &&
    [...document.images].every((image) => image.complete);

  const fingerprint = () =>
    [
      performance.getEntriesByType("resource").length,
      document.styleSheets.length,
      root.scrollWidth,
      root.scrollHeight,
    ].join();

  const finishAnimations = () => {
    for (const animation of document.getAnimations()) {
      if (Number.isFinite(animation.effect?.getComputedTiming().endTime)) {
        animation.finish();
      }
    }
  };

  performance.setResourceTimingBufferSize(10000);
  for (const image of document.images) image.loading = "eager";

  let previous = "";
  let quietSince = performance.now();
  let settled = false;
  while (!settled && performance.now() < deadline) {
    await new Promise((resolve) => setTimeout(resolve, POLL_MS));
    const current = fingerprint();
    if (!isLoaded() || current !== previous) {
      previous = current;
      quietSince = performance.now();
    }
    settled = performance.now() - quietSince >= QUIET_MS;
  }

  finishAnimations();
  for (const font of document.fonts) {
    if (font.status === "error") failures.add(`font ${font.family}`);
  }

  return JSON.stringify({
    settled,
    width: Math.max(root.scrollWidth, window.innerWidth),
    height: Math.max(root.scrollHeight, window.innerHeight),
    failedResources: [...failures],
  });
}
