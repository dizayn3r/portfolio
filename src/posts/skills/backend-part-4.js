const post = {
    blocks: [
        { type: "p", text: "With REST, the server decides what each endpoint returns. With GraphQL, the client asks for exactly the fields it needs. That helps when many screens need different slices of the same data." },

        { type: "h2", text: "One request instead of three" },
        { type: "code", lang: "graphql", code: `query TaskScreen($id: ID!) {
  task(id: $id) {
    title
    owner {
      name
    }
    comments(first: 3) {
      text
    }
  }
}` },

        { type: "h2", text: "The N+1 problem" },
        { type: "p", text: "Each field has its own resolver. Loading 50 tasks with their owners runs 1 query for the tasks and then 50 for the owners. DataLoader fixes this by collecting the IDs requested in the same moment and loading them together." },
        { type: "code", lang: "javascript", code: `import DataLoader from "dataloader";

export function createLoaders(db) {
  return {
    users: new DataLoader(async (ids) => {
      const rows = await db.usersByIds(ids);
      const byId = new Map(rows.map((user) => [user.id, user]));
      return ids.map((id) => byId.get(id) ?? null); // same order as the ids
    }),
  };
}

export const resolvers = {
  Task: {
    owner: (task, _args, { loaders }) => loaders.users.load(task.ownerId),
  },
};` },
        { type: "p", text: "Two rules: return results in the same order as the IDs, and create new loaders for every request. Otherwise one user can be served another user's cached data." },
        { type: "flow", caption: "Batching turns 51 queries into 2.", steps: [
            ["Query", "50 tasks with owners"],
            ["Resolvers", "ask for 50 owner ids"],
            ["DataLoader", "one batch, no duplicates"],
            ["Database", "1 query instead of 50"],
        ] },

        { type: "h2", text: "Protect the endpoint" },
        { type: "ul", items: [
            ["Limit depth and cost", "a nested query can ask for millions of rows."],
            ["Check permissions per field or type", "not only at the entry point, because data can be reached by many paths."],
            ["Prefer persisted queries", "if only your own apps call the API, accept only the queries they ship with."],
        ] },

        { type: "h2", text: "Comparison" },
        { type: "table", head: ["Topic", "REST", "GraphQL"], rows: [
            ["Caching", "HTTP and CDN caching work by default", "Needs a client cache or persisted queries"],
            ["Errors", "Status codes", "Often 200 with an errors list"],
            ["File upload", "Simple", "Awkward: upload to storage directly"],
            ["Changes", "New version or new fields", "Add fields, mark old ones deprecated"],
            ["Monitoring", "Per URL", "Per operation name, so name your queries"],
        ] },

        { type: "h2", text: "When to choose which" },
        { type: "ul", items: [
            ["GraphQL", "several clients with different needs, and data with many relations."],
            ["REST", "simple resources, public APIs, files, and anything that benefits from HTTP caching."],
            ["A middle way", "a REST API with one endpoint per screen solves most over-fetching with no new tools."],
        ] },
    ],
};

export default post;
