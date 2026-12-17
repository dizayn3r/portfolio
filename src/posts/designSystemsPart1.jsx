// Design Systems series, Part 1. Content only: the title, date and other details are in ./index.js.
import { LayersDiagram, TokenFlowDiagram, BeforeAfterDiagram } from "./diagrams/designSystemsDiagrams";

const tokensCss = `:root {
  --color-primary: #2563eb;
  --color-surface: #ffffff;
  --color-text: #0f172a;
  --space-2: 8px;
  --space-4: 16px;
  --radius-md: 8px;
}

[data-theme="dark"] {
  --color-surface: #0f172a;
  --color-text: #f8fafc;
}`;

const buttonJsx = `export function Button({ children, ...props }) {
  return (
    <button
      style={{
        background: "var(--color-primary)",
        color: "#fff",
        padding: "var(--space-2) var(--space-4)",
        borderRadius: "var(--radius-md)",
      }}
      {...props}
    >
      {children}
    </button>
  );
}`;

const post = {
    blocks: [
        { type: "p", text: "Every growing product ends up in the same place. There are five button styles, three slightly different greys and a modal that only one person knows how to change. Engineers copy and paste components between screens, and designers redraw the same card in every Figma file." },
        { type: "figure", Diagram: BeforeAfterDiagram, caption: "The same action, seven different buttons, versus one component with clear variants." },
        { type: "p", text: "A design system is how teams get out of that. In this series I'll walk through how to build one from scratch, based on what has worked for me on dashboards, mobile apps and admin tools." },

        { type: "h2", text: "What a design system actually is" },
        { type: "p", text: "A design system is more than a component library or a Figma file. It is a shared source of truth with four layers:" },
        { type: "ol", items: [
            ["Design tokens", "the raw decisions. Colors, spacing, typography, radii, shadows and motion, stored as named values (color.primary.500, space.4) instead of hard-coded hex codes and pixels."],
            ["Components", "reusable UI built only from those tokens. Buttons, inputs, cards, modals, tables."],
            ["Patterns and guidelines", "how components combine. Forms, empty states, error handling, layout grids, accessibility rules."],
            ["Documentation and governance", "where it all lives, who owns it, and how changes are proposed, versioned and released."],
        ] },
        { type: "figure", Diagram: LayersDiagram, caption: "The four layers of a design system. Tokens are the foundation everything else is built on." },
        { type: "p", text: "If one layer is missing, the system drifts. Tokens without components get ignored, and components without docs get misused." },

        { type: "h2", text: "Why it's worth the effort" },
        { type: "ul", items: [
            ["Consistency", "every screen speaks the same visual language, so users learn the product once."],
            ["Speed", "new features are assembled from tested parts instead of built from zero."],
            ["Accessibility by default", "fix focus states and contrast once, and every screen inherits it."],
            ["Easier theming", "dark mode or a rebrand becomes a token change, not a rewrite."],
            ["Better collaboration", "designers and developers share one vocabulary. \"Use the secondary button\" means the same thing to both."],
        ] },

        { type: "h2", text: "Signs you need one" },
        { type: "ul", items: [
            [null, "The same component exists in several slightly different versions."],
            [null, "Small visual changes take days because styles are scattered everywhere."],
            [null, "New team members keep asking \"which one should I use?\""],
            [null, "Design reviews keep catching the same spacing and color mistakes."],
        ] },

        { type: "h2", text: "A small example: tokens first" },
        { type: "p", text: "Even a tiny token file changes how you write UI:" },
        { type: "code", lang: "css", code: tokensCss },
        { type: "code", lang: "jsx", code: buttonJsx },
        { type: "p", text: "The button never mentions a hex code, so dark mode and rebrands come for free." },
        { type: "figure", Diagram: TokenFlowDiagram, caption: "A token travels from Figma to every screen. Change it once at the source and everything downstream updates." },

        { type: "h2", text: "What's coming in this series" },
        { type: "ol", items: [
            ["What a design system is and why you need one", "(this post)"],
            ["Design tokens", "naming, structure and syncing them from Figma to code."],
            ["Building a component library", "in React, with variants and accessibility built in."],
            ["Theming and dark mode", "with tokens."],
            ["Documentation", "with Storybook."],
            ["Versioning, releasing and governing", "a design system across teams."],
        ] },
        { type: "p", text: "What's the biggest UI consistency problem on your team right now? I'd love to hear about it." },
    ],
};

export default post;
