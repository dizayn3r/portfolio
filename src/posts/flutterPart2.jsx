// Flutter in Production series, Part 2. Content only: the title, date and other details are in ./index.js.
import { BlocFlowDiagram } from "./diagrams/flutterDiagrams";

const cubitDart = `class ThemeCubit extends Cubit<ThemeMode> {
  ThemeCubit() : super(ThemeMode.system);

  void setMode(ThemeMode mode) => emit(mode);
}`;

const stateDart = `// Sealed states: the compiler makes sure every case is handled.
sealed class InspectionsState {
  const InspectionsState();
}

final class InspectionsLoading extends InspectionsState {
  const InspectionsLoading();
}

final class InspectionsLoaded extends InspectionsState {
  const InspectionsLoaded(this.items);
  final List<Inspection> items;
}

final class InspectionsError extends InspectionsState {
  const InspectionsError(this.message);
  final String message;
}`;

const blocDart = `sealed class InspectionsEvent {}

final class InspectionsRequested extends InspectionsEvent {
  InspectionsRequested(this.vehicleNo);
  final String vehicleNo;
}

final class InspectionsRefreshed extends InspectionsEvent {}

class InspectionsBloc extends Bloc<InspectionsEvent, InspectionsState> {
  InspectionsBloc(this._repository) : super(const InspectionsLoading()) {
    on<InspectionsRequested>(_onRequested, transformer: restartable());
    on<InspectionsRefreshed>(_onRefreshed, transformer: droppable());
  }

  final InspectionRepository _repository;
  String? _vehicleNo;

  Future<void> _onRequested(InspectionsRequested event, Emitter<InspectionsState> emit) async {
    _vehicleNo = event.vehicleNo;
    emit(const InspectionsLoading());
    await _load(emit);
  }

  Future<void> _onRefreshed(InspectionsRefreshed event, Emitter<InspectionsState> emit) async {
    if (_vehicleNo != null) await _load(emit);
  }

  Future<void> _load(Emitter<InspectionsState> emit) async {
    final result = await _repository.getInspections(vehicleNo: _vehicleNo!);
    switch (result) {
      case Success(:final value):
        emit(InspectionsLoaded(value));
      case Failure(:final failure):
        emit(InspectionsError(failure.message));
    }
  }
}`;

const uiDart = `class InspectionsPage extends StatelessWidget {
  const InspectionsPage({super.key, required this.vehicleNo});
  final String vehicleNo;

  @override
  Widget build(BuildContext context) {
    return BlocProvider(
      create: (_) => getIt<InspectionsBloc>()..add(InspectionsRequested(vehicleNo)),
      child: BlocBuilder<InspectionsBloc, InspectionsState>(
        builder: (context, state) => switch (state) {
          InspectionsLoading() => const Center(child: CircularProgressIndicator()),
          InspectionsError(:final message) => ErrorView(message: message),
          InspectionsLoaded(:final items) => RefreshIndicator(
              onRefresh: () async => context.read<InspectionsBloc>().add(InspectionsRefreshed()),
              child: InspectionList(items: items),
            ),
        },
      ),
    );
  }
}`;

const testDart = `blocTest<InspectionsBloc, InspectionsState>(
  'emits [Loading, Loaded] when inspections load',
  setUp: () => when(() => repo.getInspections(vehicleNo: 'HR26AB1234'))
      .thenAnswer((_) async => Success([inspection])),
  build: () => InspectionsBloc(repo),
  act: (bloc) => bloc.add(InspectionsRequested('HR26AB1234')),
  expect: () => [
    const InspectionsLoading(),
    InspectionsLoaded([inspection]),
  ],
);`;

const post = {
    blocks: [
        { type: "p", text: "With the layers from Part 1 in place, the presentation layer needs a way to turn user actions and data into UI. I use BLoC in almost every production app: it's predictable, it separates logic from widgets, and it's very easy to test." },
        { type: "p", text: "For a deeper walkthrough of combining BLoC with Clean Architecture, see my earlier article on DEV.", link: { href: "https://dev.to/skntin/clean-architecture-with-bloc-in-flutter-a-practical-guide-5b4d", label: "Clean Architecture with BLoC in Flutter: A Practical Guide" } },

        { type: "h2", text: "How data flows" },
        { type: "figure", Diagram: BlocFlowDiagram, caption: "The UI sends events, the bloc talks to the repository and emits states, and the UI rebuilds from each new state." },
        { type: "p", text: "Data only moves in one direction. Widgets never change state directly, they only describe what happened. That's what makes a bug reproducible: the same events in the same order always give the same states." },

        { type: "h2", text: "Cubit or Bloc?" },
        { type: "ul", items: [
            ["Cubit", "methods instead of events. Perfect for simple state like a theme, a form field or a toggle."],
            ["Bloc", "explicit events. Use it when you need to control concurrency, debounce input, or trace exactly what the user did."],
        ] },
        { type: "code", lang: "dart", code: cubitDart },
        { type: "p", text: "Start with a Cubit and switch to a Bloc when you need event transformers. The states and the UI don't change." },

        { type: "h2", text: "Model states with sealed classes" },
        { type: "p", text: "Dart 3's sealed classes make impossible states impossible. A screen can't be loading and showing an error at the same time, and a switch over the state must handle every case:" },
        { type: "code", lang: "dart", code: stateDart },

        { type: "h2", text: "A complete Bloc" },
        { type: "code", lang: "dart", code: blocDart },
        { type: "p", text: "The transformers come from bloc_concurrency. restartable() cancels a slow request when the user picks another vehicle, and droppable() ignores extra pull-to-refresh gestures while one is already running. These two lines prevent a whole class of race-condition bugs." },

        { type: "h2", text: "Connecting the UI" },
        { type: "code", lang: "dart", code: uiDart },
        { type: "ul", items: [
            ["BlocBuilder", "rebuilds widgets from state. Use buildWhen to skip rebuilds that don't change the UI."],
            ["BlocListener", "one-off side effects: snackbars, navigation, dialogs. Never do these inside a builder."],
            ["BlocSelector", "rebuild only when one field of the state changes, such as a counter in an app bar."],
        ] },

        { type: "h2", text: "Rules that keep blocs healthy" },
        { type: "ul", items: [
            [null, "One bloc per screen or feature, not one giant app bloc."],
            [null, "Blocs never import Flutter widgets or BuildContext."],
            [null, "Blocs don't talk to each other directly. Share data through repositories or streams."],
            [null, "States are immutable. Use equatable or freezed so equal states don't trigger rebuilds."],
        ] },

        { type: "h2", text: "Testing with bloc_test" },
        { type: "p", text: "Because a bloc is plain Dart with injected dependencies, testing it is a few lines: mock the repository, send events, and assert the states:" },
        { type: "code", lang: "dart", code: testDart },

        { type: "p", text: "In Part 3 we'll build the networking layer that the repository relies on: Dio, interceptors, token refresh and typed errors." },
    ],
};

export default post;
