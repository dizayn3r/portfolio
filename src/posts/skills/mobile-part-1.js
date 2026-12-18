const post = {
    blocks: [
        { type: "p", text: "If you know Flutter, you already know most of Jetpack Compose. Both describe the UI as a function of state and redraw only what changed. This post maps one to the other, so you can write a native Android screen, a home screen widget or a plugin without starting from zero." },

        { type: "h2", text: "The same ideas, different names" },
        { type: "table", head: ["Flutter", "Compose", "Note"], rows: [
            ["Widget", "@Composable function", "Composables are functions, not classes"],
            ["setState", "mutableStateOf with remember", "Reading the state subscribes to it"],
            ["Cubit or Bloc", "ViewModel with StateFlow", "Survives screen rotation"],
            ["ListView.builder", "LazyColumn", "Both build only the visible items"],
            ["Padding widget", "Modifier.padding", "The order of modifiers matters"],
            ["Future and async/await", "suspend functions", "Run inside a CoroutineScope"],
        ] },

        { type: "h2", text: "A complete screen" },
        { type: "p", text: "State lives in a ViewModel and flows down. Events go back up as function calls. This is the same one-way flow you get with a Cubit." },
        { type: "code", lang: "kotlin", code: `data class TasksState(
    val isLoading: Boolean = true,
    val tasks: List<String> = emptyList(),
)

class TasksViewModel(private val repo: TaskRepository) : ViewModel() {
    private val _state = MutableStateFlow(TasksState())
    val state: StateFlow<TasksState> = _state.asStateFlow()

    init {
        viewModelScope.launch {
            val tasks = repo.loadTasks()
            _state.update { it.copy(isLoading = false, tasks = tasks) }
        }
    }
}

@Composable
fun TasksScreen(viewModel: TasksViewModel) {
    val state by viewModel.state.collectAsStateWithLifecycle()

    if (state.isLoading) {
        CircularProgressIndicator()
    } else {
        LazyColumn {
            items(state.tasks) { task -> Text(task, Modifier.padding(16.dp)) }
        }
    }
}` },
        { type: "flow", caption: "One-way data flow: state goes down, events go up.", steps: [
            ["ViewModel", "holds the state"],
            ["StateFlow", "emits updates"],
            ["Composable", "draws the state"],
            ["Event", "calls the ViewModel"],
        ] },

        { type: "h2", text: "Kotlin features worth learning first" },
        { type: "ul", items: [
            ["Null safety", "String? can be null and String can't. Use ?. to call safely and ?: to supply a default."],
            ["Data classes", "equality, copy and toString come for free, like freezed in Dart."],
            ["Sealed interfaces", "a closed set of types that when can check exhaustively."],
            ["Scope functions", "let, apply and also are handy, but nesting them quickly becomes hard to read."],
        ] },

        { type: "h2", text: "What surprises Flutter developers" },
        { type: "ul", items: [
            ["Modifier order", "Modifier.padding(8.dp).background(Red) and the reverse look different, because each modifier wraps the next."],
            ["remember is not enough for rotation", "use rememberSaveable for small UI state, or a ViewModel for everything else."],
            ["Recomposition can run often and in any order", "never start network calls in the body of a composable. Use LaunchedEffect or the ViewModel."],
        ] },

        { type: "h2", text: "When you need native code in a Flutter app" },
        { type: "p", text: "Most Flutter apps need a little Kotlin sooner or later: a vendor SDK, a foreground service or a home screen widget. Keep that code behind a small interface and expose it through Pigeon or a platform channel." },
    ],
};

export default post;
