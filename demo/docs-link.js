// Keep the native Docs pill aligned with the selected family language.
export function attachDocsLink(panel) {
  const refresh = () => {
    const japanese = document.documentElement.lang === "ja";
    const href = japanese ? "docs/ja/index.html" : "docs/index.html";
    if (panel) panel.docsHref = href;
    for (const link of document.querySelectorAll('[data-say="pageDocs"], #use a[href^="docs/"]')) {
      link.href = href;
      if (link.dataset.say === "pageDocs") link.textContent = japanese ? "ドキュメント" : "Docs";
    }
  };
  new MutationObserver(refresh).observe(document.documentElement, { attributeFilter: ["lang"] });
  refresh();
}
