const post = {
    blocks: [
        { type: "p", text: "TypeScript pays off when types describe what can really happen. Most of the value comes from a handful of features." },

        { type: "h2", text: "Make impossible states impossible" },
        { type: "p", text: "Three separate booleans allow eight combinations, and most of them are nonsense. A union allows only the real ones:" },
        { type: "code", lang: "typescript", code: `type LoadState<T> =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; data: T };

function describe(state: LoadState<string[]>): string {
  switch (state.status) {
    case "loading":
      return "Loading";
    case "error":
      return state.message; // only exists here
    case "ready":
      return state.data.length + " items";
    default: {
      const unreachable: never = state; // compile error if a case is missing
      return unreachable;
    }
  }
}` },

        { type: "h2", text: "Check data at the border" },
        { type: "p", text: "Types disappear at runtime. Writing \"as User\" on an API response is a promise that nobody checks. Accept unknown, then prove it:" },
        { type: "code", lang: "typescript", code: `type User = { id: number; name: string };

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "name" in value &&
    typeof value.name === "string"
  );
}

async function fetchUser(id: number): Promise<User> {
  const response = await fetch("/api/users/" + id);
  const body: unknown = await response.json();
  if (!isUser(body)) throw new Error("Unexpected user response");
  return body;
}` },
        { type: "p", text: "For larger shapes, a library such as Zod gives you the check and the type from one definition." },

        { type: "h2", text: "Useful built-in types" },
        { type: "table", head: ["Type", "Gives you", "Example use"], rows: [
            ["Partial<T>", "Every field optional", "Update forms"],
            ["Pick<T, K>", "Only some fields", "List rows"],
            ["Omit<T, K>", "Everything except some fields", "Create requests without an id"],
            ["Record<K, V>", "An object with known keys", "Lookup tables"],
            ["ReturnType<F>", "What a function returns", "Reusing inferred types"],
        ] },

        { type: "h2", text: "satisfies: check without losing detail" },
        { type: "code", lang: "typescript", code: `const routes = {
  home: "/",
  blog: "/blog",
} satisfies Record<string, string>;

type RouteName = keyof typeof routes; // "home" | "blog", not just string` },

        { type: "h2", text: "Compiler settings to turn on" },
        { type: "ul", items: [
            ["strict", "the single most valuable option. Start every project with it."],
            ["noUncheckedIndexedAccess", "array[0] might be undefined, and now the compiler says so."],
            ["noImplicitOverride", "catches methods that silently stop overriding."],
        ] },

        { type: "h2", text: "Where to stop" },
        { type: "ul", items: [
            ["Let inference work", "annotate function inputs and public results, not every variable."],
            ["Avoid any", "unknown is safer, because you must check it before using it."],
            ["Keep generics simple", "if a type parameter is used only once, you probably don't need it."],
        ] },
    ],
};

export default post;
