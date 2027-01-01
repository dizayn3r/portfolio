// Design Systems series, Part 3. Content only: the title, date and other details are in ./index.js.
import { ButtonAnatomyDiagram } from "./diagrams/designSystemsDiagrams";

const folderTree = `packages/ui/
├── src/
│   ├── Button/
│   │   ├── Button.jsx
│   │   ├── Button.css
│   │   ├── Button.test.jsx
│   │   └── Button.stories.jsx
│   ├── Input/
│   ├── Card/
│   └── index.js        // public API: export only what's supported
├── package.json
└── README.md`;

const buttonJsx = `import { forwardRef } from "react";
import "./Button.css";

const variants = ["primary", "secondary", "ghost", "danger"];
const sizes = ["sm", "md", "lg"];

export const Button = forwardRef(function Button(
  { variant = "primary", size = "md", loading = false, icon, children, ...props },
  ref
) {
  if (!variants.includes(variant)) console.warn(\`Button: unknown variant "\${variant}"\`);

  return (
    <button
      ref={ref}
      className={\`ds-button ds-button--\${variant} ds-button--\${size}\`}
      disabled={props.disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {icon && <span className="ds-button__icon" aria-hidden="true">{icon}</span>}
      <span className="ds-button__label">{children}</span>
    </button>
  );
});`;

const buttonCss = `.ds-button {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  border-radius: var(--radius-md);
  font: var(--font-label);
  transition: background 150ms;
}
.ds-button--md { padding: var(--space-2) var(--space-4); }
.ds-button--primary {
  background: var(--color-action-primary);
  color: var(--color-text-inverse);
}
.ds-button--primary:hover { background: var(--color-action-primary-hover); }
.ds-button:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.ds-button:disabled { opacity: 0.5; cursor: not-allowed; }`;

const testJsx = `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

test("is reachable and clickable with the keyboard", async () => {
  const onClick = vi.fn();
  render(<Button onClick={onClick}>Save</Button>);

  await userEvent.tab();
  expect(screen.getByRole("button", { name: "Save" })).toHaveFocus();

  await userEvent.keyboard("{Enter}");
  expect(onClick).toHaveBeenCalledOnce();
});`;

const post = {
    blocks: [
        { type: "p", text: "With tokens in place (Part 2), we can build the components teams actually use. A good component library is boring in the best way: every component looks right, behaves the same, and works with a keyboard and screen reader without anyone thinking about it." },

        { type: "h2", text: "Start with the API, not the styles" },
        { type: "p", text: "The props a component accepts are a contract you'll support for years. Before writing CSS, decide:" },
        { type: "ul", items: [
            ["Variants", "a small, named set: primary, secondary, ghost, danger. Not a color prop."],
            ["Sizes", "sm, md, lg, mapped to spacing and type tokens."],
            ["States", "disabled, loading, invalid. Each one handled inside the component."],
            ["Escape hatches", "pass unknown props through to the DOM element and forward the ref, so teams don't fork the component."],
        ] },
        { type: "p", text: "Avoid props like color=\"#2563eb\" or padding=\"12px\". They let every screen make its own decisions again, which is the problem the design system exists to solve." },

        { type: "h2", text: "Anatomy of a component" },
        { type: "p", text: "Even a button has several parts, and each one should be backed by a token:" },
        { type: "figure", Diagram: ButtonAnatomyDiagram, caption: "Every visible property of the button comes from a token, including the focus ring." },

        { type: "h2", text: "A Button built on tokens" },
        { type: "code", lang: "jsx", code: buttonJsx },
        { type: "code", lang: "css", code: buttonCss },
        { type: "p", text: "There are no hex codes or pixel values in the component, only tokens. A new theme or a spacing change needs no edits here." },

        { type: "h2", text: "Accessibility built in" },
        { type: "p", text: "Accessibility belongs in the library, so product teams get it for free:" },
        { type: "ul", items: [
            ["Use the right element", "a <button> for actions and an <a> for navigation. You get keyboard support and screen reader roles without extra code."],
            ["Visible focus", "a :focus-visible ring on every interactive component, using a token with enough contrast in every theme."],
            ["Labels", "icon-only buttons must require an aria-label. Make it a required prop, or warn in development."],
            ["State announcements", "aria-busy for loading, aria-invalid and aria-describedby for form errors."],
            ["Contrast", "check every text and background token pair against WCAG AA (4.5:1 for body text)."],
        ] },

        { type: "h2", text: "Folder structure" },
        { type: "p", text: "Keep each component's code, styles, tests and stories together, and export a deliberate public API from one index file:" },
        { type: "code", lang: "text", code: folderTree },

        { type: "h2", text: "Test behaviour, not markup" },
        { type: "p", text: "Tests should check what users experience: can I reach it with Tab, does Enter work, does a screen reader get the right name. Testing Library makes that natural:" },
        { type: "code", lang: "jsx", code: testJsx },

        { type: "h2", text: "Composition over configuration" },
        { type: "p", text: "When a component starts collecting props like showHeader, headerIcon and headerAction, split it into parts instead: <Card>, <Card.Header>, <Card.Body>. Teams can then arrange the parts as they need without you adding a new prop for every case." },

        { type: "p", text: "In Part 4 we'll use the semantic token tier to add theming and dark mode, without touching a single component." },
    ],
};

export default post;
