const post = {
    blocks: [
        { type: "p", text: "Most confusing JavaScript bugs come from two things: not knowing when code runs, and not knowing which variable it sees. Both follow simple rules." },

        { type: "h2", text: "The event loop" },
        { type: "p", text: "JavaScript runs one thing at a time. When the current code finishes, all waiting microtasks (promises) run, and then one task (timers, clicks, network events)." },
        { type: "code", lang: "javascript", code: `console.log("1 sync");
setTimeout(() => console.log("4 task"), 0);
Promise.resolve().then(() => console.log("3 microtask"));
console.log("2 sync");
// Prints 1, 2, 3, 4` },
        { type: "flow", caption: "One turn of the event loop in the browser.", steps: [
            ["Run the current code", "until the stack is empty"],
            ["Run all microtasks", "promise callbacks"],
            ["Draw the page", "if needed"],
            ["Run one task", "timer, click, network"],
        ] },
        { type: "p", text: "A long calculation blocks all of this, including clicks and drawing. Split it up or move it to a Web Worker." },

        { type: "h2", text: "Closures" },
        { type: "p", text: "A function remembers the variables around it, not a copy of their values. That is the whole idea, and it lets you keep private state:" },
        { type: "code", lang: "javascript", code: `function debounce(fn, delay) {
  let timer; // private to this debounced function
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

const search = debounce((text) => console.log("Searching for", text), 300);` },

        { type: "h2", text: "Run requests together, but not all at once" },
        { type: "p", text: "Awaiting in a loop is slow. Promise.all on 500 items can overload the server. Limit how many run at the same time:" },
        { type: "code", lang: "javascript", code: `async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;

  async function worker() {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index], index);
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}` },

        { type: "h2", text: "Cancel what you no longer need" },
        { type: "code", lang: "javascript", code: `let controller;

async function loadResults(query) {
  controller?.abort(); // drop the previous request
  controller = new AbortController();
  const response = await fetch("/api/search?q=" + encodeURIComponent(query), {
    signal: controller.signal,
  });
  if (!response.ok) throw new Error("Search failed: " + response.status);
  return response.json();
}` },
        { type: "p", text: "fetch only rejects on network failure. A 404 or 500 still resolves, so check response.ok every time." },

        { type: "h2", text: "Which promise helper?" },
        { type: "table", head: ["Helper", "Resolves when", "Use it for"], rows: [
            ["Promise.all", "All succeed; rejects on the first failure", "Data you need together"],
            ["Promise.allSettled", "All finish, either way", "Batches where some may fail"],
            ["Promise.race", "The first one finishes, either way", "Timeouts"],
            ["Promise.any", "The first one succeeds", "Fallback servers"],
        ] },

        { type: "h2", text: "Small rules that prevent bugs" },
        { type: "ul", items: [
            ["Use === everywhere", "== converts types in surprising ways."],
            ["Prefer ?? to || for defaults", "|| also replaces 0 and an empty string."],
            ["Copy before sorting", "sort changes the array in place. toSorted returns a new one."],
            ["Never leave a promise alone", "await it, return it, or catch its error."],
        ] },
    ],
};

export default post;
