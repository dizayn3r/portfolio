// Design Systems series, Part 6. Content only: the title, date and other details are in ./index.js.
import { GovernanceDiagram } from "./diagrams/designSystemsDiagrams";

const changeset = `---
"@acme/ui": minor
"@acme/tokens": patch
---

Add a \`danger\` variant to Button.
Darken \`color.text.muted\` in dark mode to meet WCAG AA contrast.`;

const packageJson = `{
  "name": "@acme/ui",
  "version": "2.4.0",
  "type": "module",
  "exports": {
    ".": "./dist/index.js",
    "./styles.css": "./dist/styles.css"
  },
  "peerDependencies": {
    "react": "^18 || ^19"
  },
  "sideEffects": ["*.css"]
}`;

const deprecation = `export function Button({ kind, variant, ...props }) {
  if (kind !== undefined && import.meta.env.DEV) {
    console.warn(
      'Button: "kind" is deprecated and will be removed in v3. Use "variant" instead.'
    );
  }
  return <BaseButton variant={variant ?? kind} {...props} />;
}`;

const post = {
    blocks: [
        { type: "p", text: "Once several products depend on your design system, every change has consequences. A renamed prop can break three apps, and a color tweak can fail an accessibility audit somewhere else. This final part covers the process side: how to release changes safely and how to decide what gets in." },

        { type: "h2", text: "Version it like any library" },
        { type: "p", text: "Publish the system as packages (for example @acme/tokens and @acme/ui) and follow semantic versioning strictly:" },
        { type: "ul", items: [
            ["Patch (2.4.1)", "bug fixes and token tweaks that don't change the API, like a contrast fix."],
            ["Minor (2.5.0)", "new components, variants or props. Nothing existing changes."],
            ["Major (3.0.0)", "removed or renamed props, components or tokens, and big visual changes."],
        ] },
        { type: "p", text: "Treat visual changes with care. Changing the default button height doesn't break the build, but it can break layouts. If a change would surprise a product team, it deserves at least a minor version and a clear note." },

        { type: "h2", text: "Release notes from changesets" },
        { type: "p", text: "Changesets makes contributors describe the impact of each change in the pull request itself. On release, they become version bumps and a changelog:" },
        { type: "code", lang: "md", code: changeset },

        { type: "h2", text: "Packaging" },
        { type: "p", text: "Ship ES modules, declare React as a peer dependency so apps don't get two copies, and expose styles explicitly:" },
        { type: "code", lang: "json", code: packageJson },

        { type: "h2", text: "Deprecate before you delete" },
        { type: "p", text: "Never remove something in the same release you replace it. Support both for at least one minor version, warn in development, and remove it in the next major:" },
        { type: "code", lang: "jsx", code: deprecation },
        { type: "p", text: "For bigger migrations, ship a codemod that rewrites the old API automatically. Teams upgrade much faster when the upgrade is one command." },

        { type: "h2", text: "Governance: who decides what gets in" },
        { type: "p", text: "There are three common models:" },
        { type: "ul", items: [
            ["Centralized", "a dedicated team builds everything. Consistent, but it can become a bottleneck."],
            ["Federated", "product teams contribute, and a small core team reviews and maintains. This scales best for most companies."],
            ["Hybrid", "the core team owns foundations (tokens, primitives), and product teams contribute patterns and components."],
        ] },
        { type: "p", text: "Whatever the model, make the path for a contribution clear and lightweight:" },
        { type: "figure", Diagram: GovernanceDiagram, caption: "A contribution moves from a proposal to a released, adopted component. Most ideas should be checked against what already exists first." },

        { type: "h2", text: "Measure adoption" },
        { type: "p", text: "You can't improve what you don't measure. Useful signals:" },
        { type: "ul", items: [
            ["Coverage", "the share of UI in each app that uses system components, found by scanning imports."],
            ["Version lag", "how many versions behind each app is."],
            ["Detached styles", "hard-coded colors and spacing found by a lint rule."],
            ["Requests and feedback", "what teams ask for, and what they build themselves instead."],
        ] },

        { type: "h2", text: "Wrapping up the series" },
        { type: "p", text: "Across six parts we went from why a design system matters, through tokens, components, theming and documentation, to releasing and governing it. The common thread: make the right way the easy way. When using the system is faster than working around it, consistency takes care of itself." },
        { type: "p", text: "Thanks for following along. I'd love to hear how your team runs its design system." },
    ],
};

export default post;
