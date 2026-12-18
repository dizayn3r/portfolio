const post = {
    blocks: [
        { type: "p", text: "If you come from Express, Spring Boot looks like a lot of annotations. Behind them is one idea: you declare what a class needs, and Spring builds and connects the objects." },

        { type: "h2", text: "Express and Spring Boot side by side" },
        { type: "table", head: ["Express", "Spring Boot"], rows: [
            ["app.get(\"/tasks\")", "@GetMapping(\"/tasks\")"],
            ["Middleware", "Filters and interceptors"],
            ["Error handler with four arguments", "@RestControllerAdvice"],
            ["dotenv", "application.yml and profiles"],
            ["Passing objects by hand", "Constructor injection"],
            ["One event loop", "One thread per request, or virtual threads"],
        ] },

        { type: "h2", text: "A controller and a service" },
        { type: "code", lang: "java", code: `@RestController
@RequestMapping("/tasks")
class TaskController {
    private final TaskService service;

    TaskController(TaskService service) { // Spring supplies this
        this.service = service;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    TaskResponse create(@Valid @RequestBody NewTask body) {
        return service.create(body);
    }
}

record NewTask(@NotBlank @Size(max = 200) String title) {}

record TaskResponse(Long id, String title) {}

@Service
class TaskService {
    private final TaskRepository repository;

    TaskService(TaskRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public TaskResponse create(NewTask body) {
        Task saved = repository.save(new Task(body.title()));
        return new TaskResponse(saved.getId(), saved.getTitle());
    }
}` },
        { type: "flow", caption: "Keep HTTP types out of the service, and entities out of the response.", steps: [
            ["Controller", "HTTP in and out"],
            ["Service", "rules and transactions"],
            ["Repository", "data access"],
            ["Database"],
        ] },

        { type: "h2", text: "Errors in one place" },
        { type: "code", lang: "java", code: `@RestControllerAdvice
class ApiErrors {
    @ExceptionHandler(EntityNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    Map<String, String> notFound(EntityNotFoundException error) {
        return Map.of("error", "Not found");
    }
}` },

        { type: "h2", text: "The proxy trap" },
        { type: "p", text: "Annotations such as @Transactional work because Spring wraps your object in a proxy. If one method calls another in the same class, the call skips the proxy and no transaction starts. Move the second method to another class." },

        { type: "h2", text: "Other things that catch people out" },
        { type: "ul", items: [
            ["Rollback rules", "by default a transaction rolls back on unchecked exceptions, not on checked ones."],
            ["Lazy loading", "reading a relation outside the transaction fails, or runs a query per row. Fetch what you need in the repository."],
            ["Returning entities", "it exposes internal fields and can loop forever on two-way relations. Return records."],
            ["Field injection", "use constructor injection, so a class can be tested without Spring."],
        ] },

        { type: "h2", text: "When to choose it" },
        { type: "p", text: "Spring Boot suits large teams, long-lived systems and companies that already run Java. For a small API maintained by JavaScript developers, Express is less to carry." },
    ],
};

export default post;
