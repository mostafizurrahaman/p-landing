import sanitizeHtml from "sanitize-html";

/** Second line of defence: the backend already cleans this HTML when saving it. */
export const cleanHtml = (html: string) =>
  sanitizeHtml(html, {
    allowedTags: [
      ...sanitizeHtml.defaults.allowedTags,
      "h1", "h2", "img", "figure", "figcaption", "iframe", "u", "s", "sub", "sup", "span", "mark",
    ],
    allowedAttributes: {
      "*": ["class"],
      a: ["href", "name", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      iframe: ["src", "width", "height", "allowfullscreen", "title"],
      h2: ["id", "style"],
      h3: ["id", "style"],
      td: ["colspan", "rowspan"],
      th: ["colspan", "rowspan", "scope"],
      p: ["style"],
    },
    // the editor only stores alignment this way
    allowedStyles: { "*": { "text-align": [/^(left|right|center|justify)$/] } },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedIframeHostnames: ["www.youtube.com", "www.youtube-nocookie.com", "player.vimeo.com"],
  });

export const textOnly = (html: string) =>
  sanitizeHtml(html.replace(/<\/(p|li|h[1-6]|td|th|tr|blockquote)>|<br\s*\/?>/gi, "$& "), {
    allowedTags: [],
    allowedAttributes: {},
  }).replace(/\s+/g, " ").trim();

/** True/false options are stored as the words "true" and "false". */
export const optionHtml = (content: string) => {
  const word = textOnly(content).toLowerCase();
  return word === "true" ? "সত্য" : word === "false" ? "মিথ্যা" : content;
};
