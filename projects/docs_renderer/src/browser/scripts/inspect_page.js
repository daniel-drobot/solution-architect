function inspectPage() {
  const root = document.documentElement;
  const images = [...document.images];
  for (const image of images) image.loading = "eager";

  return JSON.stringify({
    loaded:
      document.readyState === "complete" &&
      document.fonts.status === "loaded" &&
      images.every((image) => image.complete),
    elements: document.getElementsByTagName("*").length,
    styleSheets: document.styleSheets.length,
    width: Math.max(root.scrollWidth, window.innerWidth),
    height: Math.max(root.scrollHeight, window.innerHeight),
  });
}
