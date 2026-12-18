const post = {
    blocks: [
        { type: "p", text: "A demo API needs ten lines. A production API also has to reject bad input, report errors in one shape, survive restarts and explain itself to other developers." },

        { type: "h2", text: "URLs and status codes" },
        { type: "table", head: ["Request", "Meaning", "Success", "Common errors"], rows: [
            ["GET /tasks?limit=20", "List", "200", "400"],
            ["GET /tasks/42", "Read one", "200", "404"],
            ["POST /tasks", "Create", "201", "400, 409"],
            ["PATCH /tasks/42", "Change some fields", "200", "400, 404"],
            ["DELETE /tasks/42", "Remove", "204", "404"],
        ] },
        { type: "p", text: "Use nouns in URLs and let the method be the verb. A 401 means \"I don't know who you are\", and a 403 means \"I know, and you may not\"." },

        { type: "h2", text: "One path for every request" },
        { type: "flow", caption: "Handlers stay small because everything shared happens before or after them.", steps: [
            ["Request"],
            ["Middleware", "log, auth, limits"],
            ["Validation", "reject bad input"],
            ["Handler", "business logic"],
            ["Response", "or the error handler"],
        ] },
        { type: "code", lang: "javascript", code: `import express from "express";

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function createApp({ tasks }) {
  const app = express();
  app.use(express.json({ limit: "100kb" }));

  app.get("/tasks/:id", async (req, res) => {
    const task = await tasks.find(req.params.id);
    if (!task) throw new HttpError(404, "Task not found");
    res.json(task);
  });

  app.post("/tasks", async (req, res) => {
    const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
    if (!title) throw new HttpError(400, "title is required");
    res.status(201).json(await tasks.create({ title }));
  });

  // The only place that turns errors into responses. It needs all four arguments.
  app.use((err, req, res, next) => {
    const status = err.status ?? 500;
    if (status >= 500) console.error(err);
    res.status(status).json({
      error: status >= 500 ? "Something went wrong" : err.message,
    });
  });

  return app;
}` },
        { type: "p", text: "Express 5 passes errors from async handlers to the error handler by itself. In Express 4 you need a wrapper or a package for that. Passing tasks in makes the app easy to test with a fake store." },

        { type: "h2", text: "Pagination" },
        { type: "p", text: "Page numbers with skip get slower on every page and can repeat rows when data changes. For long lists, return a cursor: the ID of the last item, which the client sends back to get the next page." },

        { type: "h2", text: "Shut down cleanly" },
        { type: "p", text: "On every deploy the old process is told to stop. Finish the requests in progress first:" },
        { type: "code", lang: "javascript", code: `const server = app.listen(3000);

process.on("SIGTERM", () => {
  server.close(async () => {
    await database.close();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref(); // don't hang forever
});` },

        { type: "h2", text: "Documentation with OpenAPI and Swagger" },
        { type: "code", lang: "yaml", code: `openapi: 3.0.3
info:
  title: Tasks API
  version: 1.0.0
paths:
  /tasks/{id}:
    get:
      summary: Read one task
      parameters:
        - name: id
          in: path
          required: true
          schema: { type: string }
      responses:
        "200":
          description: The task
        "404":
          description: No task with this id` },
        { type: "p", text: "Swagger UI turns this file into a page where people can try the API. Keep the file in the same repository and check it in CI, because wrong documentation is worse than none." },

        { type: "h2", text: "Before you go live" },
        { type: "ul", items: [
            ["Rate limit", "login and other expensive endpoints first."],
            ["Set timeouts", "on every outgoing HTTP and database call."],
            ["Never block the event loop", "move heavy work such as PDF generation to a worker or a queue."],
            ["Log with a request ID", "so you can follow one request across services."],
        ] },
    ],
};

export default post;
