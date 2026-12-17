// Design Systems series, Part 5. Content only: the title, date and other details are in ./index.js.
import { DocsPipelineDiagram } from "./diagrams/designSystemsDiagrams";

const stories = `import { Button } from "./Button";

export default {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "ghost", "danger"] },
    size: { control: "radio", options: ["sm", "md", "lg"] },
  },
  args: { children: "Save changes" },
};

export const Primary = {};
export const Secondary = { args: { variant: "secondary" } };
export const Loading = { args: { loading: true } };
export const AllSizes = {
  render: (args) => (
    <div style={{ display: "flex", gap: 12 }}>
      <Button {...args} size="sm" />
      <Button {...args} size="md" />
      <Button {...args} size="lg" />
    </div>
  ),
};`;

const mdx = `import { Meta, Canvas, Controls } from "@storybook/blocks";
import * as ButtonStories from "./Button.stories";

<Meta of={ButtonStories} />

# Button

Use a button for actions on the current page. For navigation, use Link.

<Canvas of={ButtonStories.Primary} />
<Controls />

## Usage

- Use **one primary button** per view, for the main action.
- Write labels as verbs: "Save changes", not "OK".
- Use **danger** only for destructive actions, and confirm them.`;

const preview = `// .storybook/preview.js
import "../dist/tokens.css";

export const globalTypes = {
  theme: {
    toolbar: { title: "Theme", items: ["light", "dark"], dynamicTitle: true },
  },
};

export const decorators = [
  (Story, { globals }) => {
    document.documentElement.dataset.theme = globals.theme ?? "light";
    return <Story />;
  },
];`;

const post = {
    blocks: [
        { type: "p", text: "A component library without documentation gets copied, misused or rebuilt. Documentation is what turns a folder of components into a design system people trust. Storybook is the most common home for it, and it doubles as a workshop and a test bed." },

        { type: "h2", text: "What good docs answer" },
        { type: "ul", items: [
            ["What is it?", "a short description and a live example."],
            ["When should I use it?", "and, just as important, when not to."],
            ["How do I use it?", "props, variants and copy-pasteable code."],
            ["What are the rules?", "do's and don'ts, content guidelines, accessibility notes."],
        ] },

        { type: "h2", text: "One story file, many uses" },
        { type: "p", text: "A story is a component rendered in a specific state. The same stories power the docs page, the interactive playground, visual tests and accessibility checks:" },
        { type: "figure", Diagram: DocsPipelineDiagram, caption: "Write a story once, and it becomes documentation, a playground and a set of automated checks." },

        { type: "h2", text: "Writing stories" },
        { type: "p", text: "Use args so every prop becomes an interactive control, and add a story for each state that matters: default, each variant, loading, disabled, error." },
        { type: "code", lang: "jsx", code: stories },
        { type: "p", text: "The autodocs tag generates a docs page from the component's props automatically, so the API reference never goes out of date." },

        { type: "h2", text: "Adding usage guidelines with MDX" },
        { type: "p", text: "Generated docs explain the API. Guidelines explain the judgment. Write them in MDX next to the component, mixing prose with live stories:" },
        { type: "code", lang: "mdx", code: mdx },

        { type: "h2", text: "Show every theme" },
        { type: "p", text: "Load your tokens and add a toolbar switch, so reviewers can check every component in light and dark mode with one click:" },
        { type: "code", lang: "jsx", code: preview },

        { type: "h2", text: "Turn stories into tests" },
        { type: "ul", items: [
            ["Accessibility", "the a11y addon runs axe on every story and flags contrast, labelling and ARIA problems."],
            ["Visual regression", "Chromatic or Playwright screenshots catch unintended visual changes in pull requests."],
            ["Interactions", "play functions click and type in a story, then assert the result, just like a unit test."],
        ] },
        { type: "p", text: "Because these run on stories you already wrote, the checks cost almost nothing to maintain." },

        { type: "h2", text: "Docs beyond components" },
        { type: "p", text: "Don't stop at components. Add pages for the token palette, typography scale, spacing, icons and patterns like forms and empty states. Designers should be able to send a link to the docs instead of explaining the same rule again." },

        { type: "p", text: "In the final part, Part 6, we'll look at versioning, releasing and governing the system as more teams start depending on it." },
    ],
};

export default post;
