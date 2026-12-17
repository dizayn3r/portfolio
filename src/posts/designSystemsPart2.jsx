// Design Systems series, Part 2. Content only: the title, date and other details are in ./index.js.
import { TokenTiersDiagram } from "./diagrams/designSystemsDiagrams";

const tokensJson = `{
  "color": {
    "blue": {
      "500": { "$type": "color", "$value": "#3b82f6" },
      "600": { "$type": "color", "$value": "#2563eb" }
    },
    "action": {
      "primary": { "$type": "color", "$value": "{color.blue.600}" }
    }
  },
  "space": {
    "2": { "$type": "dimension", "$value": "8px" },
    "4": { "$type": "dimension", "$value": "16px" }
  }
}`;

const styleDictionary = `// style-dictionary.config.js
export default {
  source: ["tokens/**/*.json"],
  platforms: {
    css: {
      transformGroup: "css",
      buildPath: "dist/",
      files: [{ destination: "tokens.css", format: "css/variables" }],
    },
    js: {
      transformGroup: "js",
      buildPath: "dist/",
      files: [{ destination: "tokens.js", format: "javascript/es6" }],
    },
  },
};`;

const generatedCss = `:root {
  --color-blue-500: #3b82f6;
  --color-blue-600: #2563eb;
  --color-action-primary: var(--color-blue-600);
  --space-2: 8px;
  --space-4: 16px;
}`;

const post = {
    blocks: [
        { type: "p", text: "In Part 1 we saw that tokens are the foundation of a design system. Every color, spacing value and font size the product uses should come from a token. In this post we'll design a token set that scales: how to name tokens, how to layer them, and how to get them out of Figma and into code automatically." },

        { type: "h2", text: "What makes a good token" },
        { type: "p", text: "A token is a name for a design decision. #2563eb is a value; color.action.primary is a decision. The name tells you where to use it, so changing the value later doesn't mean hunting through the codebase." },
        { type: "ul", items: [
            ["Named for intent, not appearance", "text.muted survives a rebrand; text.grey400 doesn't."],
            ["Predictable", "the same pattern everywhere: category.property.variant.state."],
            ["Small", "fewer, well-chosen tokens beat hundreds nobody can remember."],
        ] },

        { type: "h2", text: "Three tiers of tokens" },
        { type: "p", text: "The most useful structure I've found has three tiers. Each tier only refers to the one below it." },
        { type: "ol", items: [
            ["Primitive tokens", "the raw palette and scales: blue.600, space.4, radius.md. They have no meaning yet."],
            ["Semantic tokens", "what a value is for: action.primary, surface.raised, text.muted. Themes are built by swapping these."],
            ["Component tokens", "optional, for one component: button.bg, card.padding. Use them only when a component needs to differ from the semantic default."],
        ] },
        { type: "figure", Diagram: TokenTiersDiagram, caption: "Components use semantic tokens, and semantic tokens point at primitives. Swap a primitive and every layer above it follows." },
        { type: "p", text: "The rule that keeps this healthy: components should never use primitive tokens directly. If a button reads blue.600, dark mode and rebrands have to touch the button. If it reads action.primary, they don't." },

        { type: "h2", text: "Naming conventions" },
        { type: "p", text: "Pick one pattern and stick to it. A good default is category, then property, then variant, then state:" },
        { type: "ul", items: [
            [null, "color.text.primary, color.text.muted, color.text.inverse"],
            [null, "color.surface.default, color.surface.raised, color.surface.overlay"],
            [null, "color.action.primary, color.action.primary.hover, color.action.primary.disabled"],
            [null, "space.1 to space.12 on a 4px scale, radius.sm, radius.md, radius.full"],
        ] },
        { type: "p", text: "Number-based scales (space.1, space.2…) are easier to extend than t-shirt sizes. There's always room between 4 and 6, but nothing fits between md and lg." },

        { type: "h2", text: "Storing tokens as JSON" },
        { type: "p", text: "Keep tokens in a platform-neutral format, not in CSS. The W3C Design Tokens Community Group (DTCG) format is becoming the standard, and tools like Figma variables exports, Tokens Studio and Style Dictionary all read it:" },
        { type: "code", lang: "json", code: tokensJson },
        { type: "p", text: "Notice {color.blue.600}: semantic tokens reference primitives instead of repeating the value." },

        { type: "h2", text: "Building tokens for every platform" },
        { type: "p", text: "Style Dictionary turns that JSON into whatever each platform needs: CSS variables for the web, a JS module for charts and canvas, and Swift or Kotlin files for native apps." },
        { type: "code", lang: "js", code: styleDictionary },
        { type: "p", text: "Running the build produces plain CSS variables that any component can use:" },
        { type: "code", lang: "css", code: generatedCss },

        { type: "h2", text: "Syncing from Figma" },
        { type: "p", text: "Designers should own token values, and engineers should never copy hex codes by hand. A workflow that works well:" },
        { type: "ol", items: [
            ["Define variables in Figma", "using the same names and tiers as the code."],
            ["Export to JSON", "with Figma's variables export or the Tokens Studio plugin, committed to a tokens repo or folder."],
            ["Open a pull request", "so token changes are reviewed like code."],
            ["Build in CI", "Style Dictionary generates the platform files and publishes them as a package."],
        ] },
        { type: "p", text: "Now a color change is a reviewed pull request, not a Slack message." },

        { type: "h2", text: "Common mistakes" },
        { type: "ul", items: [
            ["Too many tokens", "if two tokens always have the same value and meaning, merge them."],
            ["Skipping the semantic tier", "it feels like extra work until you add dark mode."],
            ["Values in names", "space.16px stops being true the day you change it."],
            ["Hand-edited output", "generated files should never be edited. Change the JSON instead."],
        ] },

        { type: "p", text: "Next up in Part 3: building a React component library on top of these tokens, with variants and accessibility built in from the start." },
    ],
};

export default post;
