const post = {
    blocks: [
        { type: "p", text: "You spend thousands of hours in your editor. A few shared settings and a working debugger give back more time than any theme or plugin." },

        { type: "h2", text: "Which one for what?" },
        { type: "table", head: ["Task", "Better tool"], rows: [
            ["Web, backend, scripts", "VS Code"],
            ["Flutter screens day to day", "Either"],
            ["Kotlin and native Android code", "Android Studio"],
            ["Emulators, profiling, layout inspection", "Android Studio"],
            ["Working on a remote server", "VS Code"],
        ] },
        { type: "p", text: "Many Flutter developers write in VS Code and open Android Studio for native code and profiling." },

        { type: "h2", text: "Share settings with the team" },
        { type: "p", text: "Files in the .vscode folder can be committed, so everyone formats code the same way." },
        { type: "code", lang: "json", code: `{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "files.trimTrailingWhitespace": true,
  "search.exclude": {
    "**/build": true,
    "**/dist": true
  },
  "[dart]": {
    "editor.rulers": [80]
  }
}` },
        { type: "p", text: "Put recommended extensions in .vscode/extensions.json. Keep personal choices such as fonts and themes in your own settings." },

        { type: "h2", text: "Debug instead of printing" },
        { type: "code", lang: "json", code: `{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "API",
      "type": "node",
      "request": "launch",
      "program": "\${workspaceFolder}/src/server.js",
      "envFile": "\${workspaceFolder}/.env",
      "skipFiles": ["<node_internals>/**"]
    }
  ]
}` },
        { type: "ul", items: [
            ["Conditional breakpoint", "stops only when, for example, id is 42. Ideal inside loops."],
            ["Logpoint", "prints a message without changing the code, so you can't forget to remove it."],
            ["Break on uncaught exceptions", "shows the variables at the moment things go wrong."],
        ] },
        { type: "flow", caption: "Debugging is a search. Each step should halve the places left to look.", steps: [
            ["Reproduce", "smallest steps"],
            ["Break", "just before the problem"],
            ["Compare", "expected and real values"],
            ["Fix"],
            ["Add a test", "so it stays fixed"],
        ] },

        { type: "h2", text: "Android Studio tools worth knowing" },
        { type: "ul", items: [
            ["Profiler", "shows CPU, memory and energy use. Always profile a release-like build."],
            ["Layout Inspector", "shows why a view has the wrong size, and which composables recompose too often."],
            ["Logcat filters", "type package:mine level:error to hide everything else."],
            ["App Inspection", "look at the app's database and network calls while it runs."],
            ["APK Analyzer", "shows what makes your app large."],
        ] },

        { type: "h2", text: "Shortcuts worth learning" },
        { type: "table", head: ["Action", "VS Code (Windows and Linux)", "Android Studio (Windows and Linux)"], rows: [
            ["Open a file", "Ctrl+P", "Ctrl+Shift+N"],
            ["Run any command", "Ctrl+Shift+P", "Ctrl+Shift+A"],
            ["Rename everywhere", "F2", "Shift+F6"],
            ["Go to definition", "F12", "Ctrl+B"],
            ["Find all uses", "Shift+F12", "Alt+F7"],
            ["Quick fix", "Ctrl+.", "Alt+Enter"],
        ] },
        { type: "p", text: "On a Mac most of these use Cmd or Option instead. Learn one a week until it's automatic." },

        { type: "h2", text: "Keep it fast" },
        { type: "ul", items: [
            ["Turn off extensions you don't use", "per project, if needed."],
            ["Exclude build folders", "from search and file watching."],
            ["Give Android Studio more memory", "if large Gradle projects make it slow."],
        ] },
    ],
};

export default post;
