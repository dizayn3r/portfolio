const post = {
    blocks: [
        { type: "p", text: "Claude Code can read your project, edit files and run commands. That makes it more than autocomplete, and it changes your job: you describe the result clearly and check the work." },

        { type: "h2", text: "A good request" },
        { type: "table", head: ["Weak", "Better"], rows: [
            ["Fix the login bug", "Login fails after the token expires. Find the cause, fix it, and add a test that fails without the fix"],
            ["Make it faster", "The tasks screen takes 4 seconds with 2,000 rows. Measure first, then bring it under 1 second"],
            ["Add a page", "Add a settings page like the profile page, with the same form components"],
        ] },
        { type: "p", text: "The pattern is always the same: the problem, where to look, what done means, and an example to follow." },
        { type: "flow", caption: "The agent does the middle. You own the start and the end.", steps: [
            ["Explain", "goal and limits"],
            ["Plan", "agree on the approach"],
            ["Build", "small steps"],
            ["Verify", "tests, app, diff"],
            ["Commit", "you decide"],
        ] },

        { type: "h2", text: "Write down the rules once" },
        { type: "p", text: "A CLAUDE.md file in the project is read in every session. Keep it short and concrete:" },
        { type: "code", lang: "text", code: `# Project notes
- Flutter app with Clean Architecture. Features live in lib/features.
- State: Cubit by default, Bloc only for complex event flows.
- Run "flutter analyze" and "flutter test" before saying a task is done.
- Never edit generated files ending in .g.dart or .freezed.dart.
- Don't commit or push unless I ask.` },
        { type: "p", text: "Add a line whenever you have to repeat a correction. Remove lines that are no longer true." },

        { type: "h2", text: "Give it a way to check itself" },
        { type: "p", text: "The results improve a lot when the agent can see whether its work is right: tests it can run, a linter, or a running app it can open. Without that, you are the only test." },

        { type: "h2", text: "Plan first for larger work" },
        { type: "p", text: "Ask for a plan before any code when a change touches many files or when there are several ways to do it. Correcting a paragraph is cheaper than correcting twenty files." },

        { type: "h2", text: "Stay in control" },
        { type: "ul", items: [
            ["Read the diff", "as carefully as a colleague's. You are responsible for what gets merged."],
            ["Start with narrow permissions", "allow safe commands, and approve the rest one by one."],
            ["Keep secrets away", "don't paste keys or customer data into a chat."],
            ["Be careful with outside content", "web pages and issue text can contain instructions that aren't yours."],
            ["Commit often", "so you can always go back."],
        ] },

        { type: "h2", text: "What it's good at, and what it isn't" },
        { type: "ul", items: [
            ["Good", "exploring unfamiliar code, repetitive changes, writing tests, finding the cause of an error, first drafts."],
            ["Needs care", "security code, database migrations, concurrency and anything that depends on facts outside the project."],
            ["Yours", "deciding what to build, and whether the result is good enough."],
        ] },

        { type: "h2", text: "When it goes wrong" },
        { type: "p", text: "If two corrections don't help, don't add a third. Start a new session with a better first message that includes what you learned. A long conversation full of failed attempts makes the next attempt worse, not better." },
    ],
};

export default post;
