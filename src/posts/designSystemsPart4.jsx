// Design Systems series, Part 4. Content only: the title, date and other details are in ./index.js.
import { ThemingDiagram } from "./diagrams/designSystemsDiagrams";

const themesCss = `/* Light is the default */
:root {
  --color-surface-default: var(--color-white);
  --color-surface-raised: var(--color-gray-50);
  --color-text-primary: var(--color-gray-900);
  --color-text-muted: var(--color-gray-500);
  --color-action-primary: var(--color-blue-600);
}

[data-theme="dark"] {
  --color-surface-default: var(--color-gray-950);
  --color-surface-raised: var(--color-gray-900);
  --color-text-primary: var(--color-gray-50);
  --color-text-muted: var(--color-gray-400);
  --color-action-primary: var(--color-blue-500);
}

/* A second brand only overrides what differs */
[data-brand="partner"] {
  --color-action-primary: var(--color-emerald-600);
}`;

const useTheme = `import { useEffect, useState } from "react";

const systemTheme = () =>
  window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

export function useTheme() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") ?? systemTheme()
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  return { theme, toggle };
}`;

const noFlash = `<!-- In <head>, before any CSS: runs before the first paint -->
<script>
  const saved = localStorage.getItem("theme");
  const dark = matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = saved ?? (dark ? "dark" : "light");
</script>`;

const post = {
    blocks: [
        { type: "p", text: "Dark mode is where a design system proves its worth. If the earlier parts were done well, adding a theme means writing one new block of token values. If they weren't, it means touching every component in the product." },

        { type: "h2", text: "Themes are just different semantic tokens" },
        { type: "p", text: "Remember the three tiers from Part 2. Components read semantic tokens like surface.default and text.primary. A theme is simply a different mapping from those semantic tokens to primitives:" },
        { type: "figure", Diagram: ThemingDiagram, caption: "The same component and the same semantic tokens. Only the mapping to primitive colors changes per theme." },
        { type: "p", text: "Components never know which theme is active. They keep asking for surface.default, and the theme decides what that means." },

        { type: "h2", text: "Defining themes in CSS" },
        { type: "p", text: "CSS custom properties make this almost free. Set the semantic tokens once for light, then override them under a data attribute:" },
        { type: "code", lang: "css", code: themesCss },
        { type: "p", text: "Brands work the same way. A partner or white-label brand overrides only the handful of tokens that differ, and inherits everything else." },

        { type: "h2", text: "Dark mode is not inverted light mode" },
        { type: "p", text: "Flipping white to black looks harsh. A few rules that make dark themes feel right:" },
        { type: "ul", items: [
            ["Avoid pure black", "use a very dark grey (#0f0f17 or similar) for the background, so shadows and borders stay visible."],
            ["Raise surfaces with lightness", "in dark mode, cards get slightly lighter than the page instead of using shadows."],
            ["Desaturate accent colors", "bright brand colors vibrate on dark backgrounds. Step one shade lighter and slightly less saturated."],
            ["Reduce contrast a little", "off-white text (#f1f5f9) is easier on the eyes than #ffffff."],
        ] },

        { type: "h2", text: "Respect the user's setting" },
        { type: "p", text: "Default to the operating system's preference, let users override it, and remember their choice:" },
        { type: "code", lang: "jsx", code: useTheme },

        { type: "h2", text: "Avoid the flash of the wrong theme" },
        { type: "p", text: "If the theme is applied from React, the page renders light first and then flips to dark, which is very noticeable. Set the attribute with a tiny inline script before the page paints:" },
        { type: "code", lang: "html", code: noFlash },

        { type: "h2", text: "Check contrast for every theme" },
        { type: "p", text: "A color pair that passes in light mode can fail in dark mode. Automate it: loop over every text and surface token pair in each theme and check the WCAG contrast ratio in CI. A failed check should block the token change, just like a failing test." },

        { type: "h2", text: "Beyond colors" },
        { type: "p", text: "Themes can change more than color. Density themes (compact vs comfortable) swap spacing tokens, and a reduced-motion theme sets motion duration tokens to zero. The mechanism is the same: different values for the same semantic names." },

        { type: "p", text: "In Part 5 we'll document all of this in Storybook, so teams can find, try and correctly use every component and theme." },
    ],
};

export default post;
