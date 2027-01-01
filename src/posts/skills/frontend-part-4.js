const post = {
    blocks: [
        { type: "p", text: "React stays simple when you follow one rule: keep as little state as possible and calculate everything else." },

        { type: "h2", text: "Where should this state live?" },
        { type: "table", head: ["Data", "Best place"], rows: [
            ["Can be calculated from props or state", "Nowhere: calculate it while rendering"],
            ["Used by one component", "useState"],
            ["Shared by siblings", "The closest common parent"],
            ["Filters, tabs, page number", "The URL"],
            ["Data from the server", "A query library such as TanStack Query"],
            ["Theme, current user", "Context"],
        ] },

        { type: "h2", text: "You might not need an effect" },
        { type: "p", text: "Effects are for syncing with something outside React, such as a subscription or the document title. They are not for deriving data:" },
        { type: "code", lang: "jsx", code: `// Avoid: an extra render, and the two values can disagree for a moment
const [visible, setVisible] = useState([]);
useEffect(() => {
  setVisible(tasks.filter((task) => task.title.includes(query)));
}, [tasks, query]);

// Better: just calculate it
const visible = tasks.filter((task) => task.title.includes(query));` },

        { type: "h2", text: "A data hook without race conditions" },
        { type: "p", text: "If the user switches from task 1 to task 2 quickly, the slower response for task 1 must not overwrite task 2." },
        { type: "code", lang: "jsx", code: `function useTask(id) {
  const [state, setState] = useState({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });

    fetch("/api/tasks/" + id, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then((data) => setState({ status: "ready", data }))
      .catch((error) => {
        if (error.name !== "AbortError") {
          setState({ status: "error", message: error.message });
        }
      });

    return () => controller.abort();
  }, [id]);

  return state;
}` },
        { type: "flow", caption: "Effects run last, after the screen has been updated.", steps: [
            ["Event", "click or response"],
            ["setState", "asks for a render"],
            ["Render", "component runs again"],
            ["Commit", "React updates the DOM"],
            ["Effects", "sync with the outside"],
        ] },

        { type: "h2", text: "Keys are identity" },
        { type: "p", text: "A key tells React which item is which. Using the array index breaks when items are added, removed or sorted: the text in an input can jump to the wrong row. Use an ID from the data." },
        { type: "p", text: "You can also use a key on purpose. Giving a form the key of the record being edited resets all its state when the record changes." },

        { type: "h2", text: "Fixing a slow screen" },
        { type: "ol", items: [
            ["Measure first", "use the Profiler in React DevTools to see what renders and why."],
            ["Move state down", "keep fast-changing state in the small component that needs it."],
            ["Pass children", "a component that receives children doesn't re-render them when its own state changes."],
            ["Virtualize long lists", "draw only the rows on screen."],
            ["Then memoize", "use memo and useMemo where the Profiler shows a real cost."],
        ] },
    ],
};

export default post;
