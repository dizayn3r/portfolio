const post = {
    blocks: [
        { type: "p", text: "Most rework comes from a missing state or an unclear ticket, not from bad code. A short, regular handoff prevents both." },
        { type: "flow", caption: "The designer sees the result before testing begins, while changes are still cheap.", steps: [
            ["Figma", "design with all states"],
            ["Questions", "asked early"],
            ["Jira", "small clear tickets"],
            ["Build", "with tokens"],
            ["Design check", "before QA"],
        ] },

        { type: "h2", text: "Reading a Figma file" },
        { type: "ul", items: [
            ["Use Dev Mode", "spacing, sizes and assets without guessing."],
            ["Look for variables and styles", "a colour called primary should be your primary token, not a copied hex value."],
            ["Understand auto layout", "it maps almost directly to Flexbox, or to Row and Column in Flutter."],
            ["Ask about resizing", "one design at 390 pixels doesn't say what happens at 320 or on a tablet."],
        ] },
        { type: "table", head: ["Figma auto layout", "CSS", "Flutter"], rows: [
            ["Horizontal or vertical", "flex-direction", "Row or Column"],
            ["Gap", "gap", "spacing, or SizedBox"],
            ["Fill container", "flex: 1", "Expanded"],
            ["Hug contents", "fit-content", "MainAxisSize.min"],
            ["Padding", "padding", "Padding"],
        ] },

        { type: "h2", text: "Ask about what isn't drawn" },
        { type: "ul", items: [
            ["Loading, empty and error", "what does each one look like?"],
            ["Long text", "a 40-letter name, or a language with longer words."],
            ["Offline and slow", "what can the user still do?"],
            ["Permissions", "what does a user without access see?"],
            ["Dark mode and large text", "does the layout still work?"],
        ] },
        { type: "p", text: "Five minutes on this list before estimating saves days later." },

        { type: "h2", text: "A ticket that doesn't come back" },
        { type: "code", lang: "text", code: `Title: Show overdue inspections on the home screen

Why: Inspectors miss overdue vehicles because they
have to open each one to see its date.

Done when:
- Overdue inspections appear first, oldest at the top
- Each row shows the vehicle number and days overdue
- With none overdue, the empty state from Figma appears
- Works offline with the last loaded data

Design: link to the exact frame
Not included: push notifications (separate ticket)` },
        { type: "p", text: "\"Done when\" should be a list that a tester can check without asking you. \"Not included\" stops a small ticket from growing." },

        { type: "h2", text: "A board that tells the truth" },
        { type: "ul", items: [
            ["Few columns", "To do, In progress, In review, Done. Every extra column needs a reason."],
            ["Limit work in progress", "finishing one thing beats starting three."],
            ["Split big work by user value", "\"inspector can see the list\", not \"backend\" and \"frontend\"."],
            ["Put the ticket key in the branch name", "Jira can then link commits and reviews when the two are connected."],
        ] },

        { type: "h2", text: "JQL searches worth saving" },
        { type: "code", lang: "text", code: `assignee = currentUser() AND statusCategory != Done ORDER BY priority DESC

project = APP AND status = "In Review" AND updated < -2d

project = APP AND type = Bug AND created >= -7d ORDER BY created DESC` },
        { type: "p", text: "The second one finds reviews that are stuck, which is often the quickest way to speed up a team." },
    ],
};

export default post;
