// Flutter in Production series, Part 1. Content only: the title, date and other details are in ./index.js.
import { FlutterLayersDiagram } from "./diagrams/flutterDiagrams";

const folderTree = `lib/
├── main_dev.dart          // one entry point per flavor
├── main_prod.dart
├── app/
│   ├── app.dart           // MaterialApp.router, theme, localization
│   ├── router.dart
│   └── di.dart            // dependency injection setup
├── core/                  // shared, feature-agnostic code
│   ├── network/           // Dio client, interceptors
│   ├── error/             // Failure types
│   └── widgets/           // design-system widgets
└── features/
    ├── auth/
    │   ├── data/          // models, data sources, repository impl
    │   ├── domain/        // entities, repository contracts, use cases
    │   └── presentation/  // blocs, pages, widgets
    └── inspections/
        ├── data/
        ├── domain/
        └── presentation/`;

const domainDart = `// domain/entities/inspection.dart: plain Dart, no Flutter imports
class Inspection {
  const Inspection({required this.id, required this.vehicleNo, required this.treadDepthMm});

  final String id;
  final String vehicleNo;
  final double treadDepthMm;

  bool get needsReplacement => treadDepthMm < 1.6;
}

// domain/repositories/inspection_repository.dart: the contract
abstract interface class InspectionRepository {
  Future<Result<List<Inspection>>> getInspections({required String vehicleNo});
}`;

const dataDart = `// data/repositories/inspection_repository_impl.dart: the implementation
class InspectionRepositoryImpl implements InspectionRepository {
  InspectionRepositoryImpl(this._api);

  final InspectionApi _api;

  @override
  Future<Result<List<Inspection>>> getInspections({required String vehicleNo}) async {
    try {
      final models = await _api.fetchInspections(vehicleNo);
      return Success(models.map((m) => m.toEntity()).toList());
    } on DioException catch (e) {
      return Failure(NetworkFailure.fromDio(e));
    }
  }
}`;

const diDart = `// app/di.dart, using get_it
final getIt = GetIt.instance;

void setupDependencies(AppConfig config) {
  getIt
    ..registerLazySingleton(() => createDio(config.baseUrl))
    ..registerLazySingleton(() => InspectionApi(getIt()))
    ..registerLazySingleton<InspectionRepository>(() => InspectionRepositoryImpl(getIt()))
    ..registerFactory(() => InspectionsBloc(getIt()));
}`;

const analysisYaml = `# analysis_options.yaml
include: package:very_good_analysis/analysis_options.yaml

analyzer:
  exclude:
    - "**/*.g.dart"
    - "**/*.freezed.dart"
  errors:
    missing_required_param: error
    missing_return: error`;

const post = {
    blocks: [
        { type: "p", text: "Most Flutter apps start as a single main.dart and a handful of screens. That's fine for a prototype, but by the time a team of five is shipping weekly, a messy structure turns every change into a risk. This series covers what I've learned shipping Flutter apps to production: architecture, state management, networking, offline support, navigation, testing, performance and releases." },
        { type: "p", text: "Part 1 is about the foundation: how to organise the code so the app stays easy to change as it grows." },

        { type: "h2", text: "Feature-first, not layer-first" },
        { type: "p", text: "A common first attempt is to group files by type: all models in one folder, all screens in another, all blocs in a third. It looks tidy, but one feature ends up spread across the whole tree, and deleting or changing it means touching everything." },
        { type: "p", text: "Group by feature instead. Each feature owns its data, domain and presentation code, and shared code lives in core:" },
        { type: "code", lang: "text", code: folderTree },
        { type: "p", text: "A new developer can open features/inspections and see everything about inspections in one place. Removing a feature is deleting one folder." },

        { type: "h2", text: "Three layers inside every feature" },
        { type: "figure", Diagram: FlutterLayersDiagram, caption: "Dependencies point inward. Presentation and data both depend on the domain, and the domain depends on nothing." },
        { type: "ol", items: [
            ["Presentation", "widgets, pages and blocs. Knows how to show things and react to the user, nothing about HTTP or databases."],
            ["Domain", "entities, repository contracts and use cases, in plain Dart. This is your business logic, and it's the easiest layer to test."],
            ["Data", "API clients, local storage, JSON models and the repository implementations that turn raw data into domain entities."],
        ] },
        { type: "p", text: "The key rule: the domain layer never imports Flutter, Dio or any database package. That's what lets you swap a REST API for GraphQL, or Hive for drift, without touching a single screen." },

        { type: "h2", text: "The domain: entities and contracts" },
        { type: "code", lang: "dart", code: domainDart },
        { type: "p", text: "Business rules like needsReplacement live on the entity, not in a widget. Every screen that shows an inspection gets the same answer." },

        { type: "h2", text: "The data layer: implementing the contract" },
        { type: "code", lang: "dart", code: dataDart },
        { type: "p", text: "The repository catches transport errors and returns a typed Result. Screens never see a DioException. Part 3 covers this error handling in depth." },

        { type: "h2", text: "Do you need use cases?" },
        { type: "p", text: "Use cases (one class per action, like GetInspections) add a layer between blocs and repositories. They earn their place when an action combines several repositories or has real business rules. For simple reads, calling the repository directly from the bloc is fine. Be pragmatic: consistency within a feature matters more than ceremony." },

        { type: "h2", text: "Dependency injection" },
        { type: "p", text: "Wire everything together in one place, so classes receive their dependencies instead of creating them. That's what makes them testable:" },
        { type: "code", lang: "dart", code: diDart },
        { type: "p", text: "get_it is simple and popular; injectable can generate this registration code, and Riverpod gives you DI and state management together. Pick one and use it everywhere." },

        { type: "h2", text: "Flavors from day one" },
        { type: "p", text: "You will need dev, staging and production builds with different API URLs, app names and icons. Adding flavors later is painful, so start with them: one main_<flavor>.dart per environment that builds an AppConfig and calls the same runApp. Part 8 covers building and signing each flavor in CI." },

        { type: "h2", text: "Strict lints" },
        { type: "p", text: "Turn on a strict rule set on the first day, while there's nothing to fix. very_good_analysis or flutter_lints with extra rules catches bugs before review:" },
        { type: "code", lang: "yaml", code: analysisYaml },

        { type: "h2", text: "Checklist" },
        { type: "ul", items: [
            [null, "Feature-first folders, with shared code in core."],
            [null, "Domain layer in plain Dart, with no Flutter or package imports."],
            [null, "Repositories return typed results, never raw exceptions."],
            [null, "All wiring in one dependency injection file."],
            [null, "Flavors and strict lints set up before the first feature."],
        ] },
        { type: "p", text: "In Part 2 we'll fill in the presentation layer with BLoC: events, states, Cubit vs Bloc, and how to keep blocs small and testable." },
    ],
};

export default post;
