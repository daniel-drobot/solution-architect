for (const element of document.body.querySelectorAll("[src]")) {
  element.src = element.src;
}
for (const link of document.body.querySelectorAll("a[href]")) {
  if (!link.getAttribute("href").startsWith("#")) link.href = link.href;
}
document.querySelector("base").remove();
