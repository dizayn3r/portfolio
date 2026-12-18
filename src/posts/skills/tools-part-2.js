const post = {
    blocks: [
        { type: "p", text: "Most people use Postman to send one request and look at the answer. With a few more steps, the same requests become documentation and automatic tests." },

        { type: "h2", text: "Set it up once" },
        { type: "ul", items: [
            ["A collection per API", "with folders by feature, stored in version control or a shared workspace."],
            ["An environment per stage", "local, staging and production, each with its own base URL."],
            ["Auth on the collection", "requests inherit it, so you change it in one place."],
        ] },
        { type: "p", text: "Write requests as {{baseUrl}}/tasks, and switch stages with one dropdown." },

        { type: "h2", text: "Tests that are worth writing" },
        { type: "code", lang: "javascript", code: `pm.test("creates the task", () => {
  pm.response.to.have.status(201);
  pm.expect(pm.response.json()).to.include({ title: "Check tyres" });
});

pm.test("answers within a second", () => {
  pm.expect(pm.response.responseTime).to.be.below(1000);
});

pm.test("has the agreed shape", () => {
  pm.response.to.have.jsonSchema({
    type: "object",
    required: ["id", "title"],
    properties: {
      id: { type: "string" },
      title: { type: "string" },
    },
  });
});

// Hand the new id to the next request
pm.collectionVariables.set("taskId", pm.response.json().id);` },
        { type: "p", text: "Checking the shape is the most useful one. It catches a renamed field before the mobile app does." },
        { type: "flow", caption: "A chain of requests tests a real story and leaves no data behind.", steps: [
            ["Log in", "save the token"],
            ["Create", "save the id"],
            ["Read", "uses that id"],
            ["Delete", "clean up"],
            ["Read again", "expect 404"],
        ] },

        { type: "h2", text: "Test the unhappy paths" },
        { type: "table", head: ["Case", "Expect"], rows: [
            ["No token", "401"],
            ["Someone else's record", "403 or 404"],
            ["Missing required field", "400 with a helpful message"],
            ["Unknown ID", "404"],
            ["The same create request twice", "No duplicate, if you support that"],
        ] },
        { type: "p", text: "Someone else's record is the check teams forget most often, and one of the most common security holes in APIs." },

        { type: "h2", text: "Run it in CI" },
        { type: "code", lang: "bash", code: `npx newman run tasks.postman_collection.json \\
  --environment staging.postman_environment.json \\
  --env-var "apiToken=$API_TOKEN" \\
  --reporters cli,junit` },
        { type: "p", text: "Newman is the open-source command line runner. Postman also has its own CLI, which works with cloud workspaces. Both return an error code when a test fails, so the pipeline stops." },

        { type: "h2", text: "Keep secrets out" },
        { type: "ul", items: [
            ["Never save real tokens in a collection", "it gets shared and exported."],
            ["Use local values or the vault", "those stay on your machine."],
            ["Check before you export", "environment files can contain old tokens."],
        ] },

        { type: "h2", text: "What belongs elsewhere" },
        { type: "p", text: "Postman is great for testing a running API from the outside. Test business rules with unit tests in the code, which run in milliseconds and show exactly which line is wrong." },
    ],
};

export default post;
