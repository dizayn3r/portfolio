const post = {
    blocks: [
        { type: "p", text: "These three are often compared, but they solve different problems. Tailwind gives you styling tools, Bootstrap gives you styled HTML, and Material UI gives you complete React components." },

        { type: "h2", text: "The same button, three ways" },
        { type: "code", lang: "jsx", code: `// Tailwind CSS: you design it, class by class
<button className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2">
  Save
</button>

// Bootstrap: you pick from ready-made styles
<button type="button" className="btn btn-primary">Save</button>

// Material UI: you use a component with behaviour built in
<Button variant="contained" loading={isSaving} onClick={save}>Save</Button>` },

        { type: "h2", text: "What you get" },
        { type: "table", head: ["", "Tailwind CSS", "Bootstrap", "Material UI"], rows: [
            ["Gives you", "Utility classes", "CSS classes and some JavaScript", "React components"],
            ["Default look", "None", "Recognisably Bootstrap", "Google's Material Design"],
            ["Works with", "Any framework", "Any framework", "React"],
            ["Custom design", "Easiest", "Possible with Sass variables", "Through the theme"],
            ["Data grids, date pickers", "Add a library", "Add a library", "Available"],
        ] },

        { type: "h2", text: "Tailwind: avoid the mess" },
        { type: "ul", items: [
            ["Extract components, not classes", "if a button repeats, make a Button component rather than a new CSS class."],
            ["Put your design in the theme", "colours and spacing as tokens, so bg-brand works everywhere."],
            ["Never build class names from pieces", "\"bg-\" + color won't be found when Tailwind scans your files. Map to full names instead."],
        ] },
        { type: "code", lang: "jsx", code: `const tones = {
  success: "bg-green-100 text-green-800",
  danger: "bg-red-100 text-red-800",
};

const Badge = ({ tone, children }) => (
  <span className={"rounded-full px-2 py-1 text-xs " + tones[tone]}>{children}</span>
);` },

        { type: "h2", text: "Bootstrap: make it yours" },
        { type: "p", text: "Bootstrap looks generic because most projects never change its variables. Set your colours, radius and fonts before you write any component, and import only the parts you use." },

        { type: "h2", text: "Material UI: theme once" },
        { type: "code", lang: "jsx", code: `const theme = createTheme({
  palette: { primary: { main: "#2563eb" } },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
  },
});` },
        { type: "p", text: "If you override the same component in many places with sx, that change belongs in the theme." },

        { type: "h2", text: "How to decide" },
        { type: "ul", items: [
            ["Custom brand and a designer on the team", "Tailwind CSS, with an accessible headless library for dialogs and menus."],
            ["Internal admin panel with tables and forms in React", "Material UI."],
            ["Server-rendered site or a quick prototype", "Bootstrap."],
            ["Two at once", "avoid it. Their resets and spacing scales conflict, and the bundle grows."],
        ] },
    ],
};

export default post;
