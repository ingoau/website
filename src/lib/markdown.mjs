// @ts-check
// Sätteri hast plugins for markdown content (blog posts, projects).

/** @typedef {NonNullable<import("@astrojs/markdown-satteri").SatteriProcessorOptions["hastPlugins"]>[number]} HastPluginEntry */

/** @type {Record<string, string>} */
const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const escapeHtml = (/** @type {string} */ s) =>
  s.replace(/[&<>"]/g, (c) => ESCAPES[c]);

const codeBlockOpen = (/** @type {string} */ language) =>
  `<div class="not-prose bg-diagonal-lines copyable-code-block relative -mx-4 border-y p-4">` +
  `<div class="absolute top-0 left-0 h-4 w-full border-b"></div>` +
  `<div class="absolute bottom-0 left-0 h-4 w-full border-t"></div>` +
  `<div class="absolute top-0 left-0 h-full w-4 border-r"></div>` +
  `<div class="absolute top-0 right-0 h-full w-4 border-l"></div>` +
  `<div class="bg-background flex border-b">` +
  `<div class="p-2 px-4 font-mono">${escapeHtml(language)}</div>` +
  `<button class="btn-interactive ml-auto border-l px-4" type="button">Copy</button>` +
  `</div>`;

/**
 * Wraps Shiki-highlighted code blocks in the framed block with a language
 * label and copy button (see CopyCodeScript.astro). Runs after Astro's
 * highlight plugin.
 * @type {HastPluginEntry}
 */
export const codeBlocks = {
  name: "code-blocks",
  element: {
    filter: ["pre"],
    visit(node, ctx) {
      const className = String(node.properties?.class ?? "");
      if (!className.split(" ").includes("astro-code")) return;
      const language = String(node.properties?.dataLanguage ?? "");
      ctx.setProperty(node, "class", `${className} p-4`);
      ctx.insertBefore(node, {
        type: "raw",
        value: codeBlockOpen(language === "plaintext" ? "" : language),
      });
      ctx.insertAfter(node, { type: "raw", value: "</div>" });
    },
  },
};

/**
 * Opens links in a new tab.
 * @type {HastPluginEntry}
 */
export const externalLinks = {
  name: "external-links",
  element: {
    filter: ["a"],
    visit(node, ctx) {
      const href = node.properties?.href;
      if (!href || String(href).startsWith("#")) return;
      ctx.setProperty(node, "target", "_blank");
      ctx.setProperty(node, "rel", ["noopener", "noreferrer"]);
    },
  },
};
