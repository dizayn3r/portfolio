const post = {
    blocks: [
        { type: "p", text: "Modern HTML and CSS do much of what used to need JavaScript or a framework. Learning them well makes every framework easier, because they all end up as HTML and CSS." },

        { type: "h2", text: "Start with meaning" },
        { type: "p", text: "Use the element that says what the content is. Screen readers, search engines and browser features such as reader mode rely on it." },
        { type: "code", lang: "html", code: `<header>
  <nav aria-label="Main">
    <a href="/">Home</a>
    <a href="/blog">Blog</a>
  </nav>
</header>
<main>
  <article>
    <h1>Post title</h1>
    <p>First paragraph.</p>
  </article>
  <details>
    <summary>Show the references</summary>
    <p>No JavaScript needed to open and close this.</p>
  </details>
</main>
<footer>Contact details</footer>` },

        { type: "h2", text: "Grid or Flexbox?" },
        { type: "table", head: ["Use", "When"], rows: [
            ["Grid", "You control rows and columns: page layouts, card galleries"],
            ["Flexbox", "Items share one line: toolbars, buttons, tags"],
            ["Normal flow", "Text. Don't put layout on paragraphs"],
        ] },

        { type: "h2", text: "A responsive card grid with no media queries" },
        { type: "code", lang: "css", code: `.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}

/* The card adapts to its own width, not to the window */
.card {
  container-type: inline-size;
}

@container (min-width: 24rem) {
  .card-body {
    display: flex;
    gap: 1rem;
  }
}

/* Type that grows smoothly between two sizes */
h1 {
  font-size: clamp(1.75rem, 1.2rem + 2.5vw, 3rem);
}` },
        { type: "p", text: "auto-fit creates as many columns as fit, and minmax stops them getting too narrow. The min(100%, 16rem) part prevents overflow on very small screens." },

        { type: "h2", text: "Themes with custom properties" },
        { type: "code", lang: "css", code: `:root {
  color-scheme: light dark;
  --text: light-dark(#111827, #f9fafb);
  --surface: light-dark(#ffffff, #0f0f17);
}

body {
  color: var(--text);
  background: var(--surface);
}` },

        { type: "h2", text: "Accessibility checks that take five minutes" },
        { type: "ul", items: [
            ["Keyboard only", "can you reach and use everything with Tab, Enter and Escape?"],
            ["Visible focus", "never remove outlines without adding a replacement. Use :focus-visible."],
            ["Contrast", "normal text needs a ratio of at least 4.5 to 1."],
            ["Labels", "every input needs a label element, not only a placeholder."],
            ["Motion", "respect prefers-reduced-motion for large animations."],
        ] },

        { type: "h2", text: "Buttons and links" },
        { type: "p", text: "A link goes somewhere. A button does something. A div with a click handler does neither properly: it can't be focused, it ignores the Enter key and it has no role." },
    ],
};

export default post;
