// Flutter Under the Hood series, Part 3. Content only: the title, date and other details are in ./index.js.
import { SealedSwitchDiagram } from "./diagrams/flutterInternalsDiagrams";

const recordsDart = `// Records: return several values without writing a class.
(int passed, int failed) summarize(List<Inspection> items) {
  final passed = items.where((i) => i.passed).length;
  return (passed, items.length - passed);
}

final (passed, failed) = summarize(inspections); // destructuring

// Named fields work too
({double lat, double lng}) lastKnownPosition() => (lat: 28.61, lng: 77.21);`;

const sealedDart = `sealed class InspectionsState {}

final class InspectionsLoading extends InspectionsState {}

final class InspectionsLoaded extends InspectionsState {
  InspectionsLoaded(this.items, {this.isStale = false});
  final List<Inspection> items;
  final bool isStale;
}

final class InspectionsFailed extends InspectionsState {
  InspectionsFailed(this.failure);
  final Failure failure;
}`;

const switchDart = `Widget build(BuildContext context) {
  final state = context.watch<InspectionsBloc>().state;

  // Exhaustive: add a new state subclass and this stops compiling
  // until you handle it. No default branch needed.
  return switch (state) {
    InspectionsLoading() => const LoadingList(),
    InspectionsLoaded(items: []) => const EmptyState(),
    InspectionsLoaded(:final items, isStale: true) => InspectionList(items, showStaleBanner: true),
    InspectionsLoaded(:final items) => InspectionList(items),
    InspectionsFailed(failure: NetworkFailure()) => const OfflineMessage(),
    InspectionsFailed(:final failure) => ErrorMessage(failure.message),
  };
}`;

const jsonDart = `// Patterns can also validate and destructure JSON in one step.
Vehicle parseVehicle(Map<String, dynamic> json) {
  if (json case {'id': String id, 'number': String number, 'odometer': int km}) {
    return Vehicle(id: id, number: number, odometerKm: km);
  }
  throw FormatException('Invalid vehicle: $json');
}`;

const modifiersDart = `// Class modifiers say how a type may be used outside its library.
abstract interface class InspectionRepository { ... } // implement it, never extend it
base class BaseApiClient { ... }                      // extend it, never implement it
final class AppConfig { ... }                          // neither, outside this library
mixin class Loggable { ... }                           // usable as a class or a mixin`;

const ifCaseDart = `// Guard clauses with when
final label = switch (inspection.treadDepthMm) {
  < 1.6 => 'Replace now',
  < 3.0 => 'Replace soon',
  _ => 'Good',
};

// if-case with a guard
if (event case TyreReading(:final depth) when depth < 1.6) {
  notifyFleetManager(event);
}`;

const post = {
    blocks: [
        { type: "p", text: "Dart 3 added records, patterns, sealed classes and class modifiers. Together they let the compiler catch a whole category of bugs, like forgetting to handle a new state, before the app ever runs. This post shows how I use them in everyday Flutter code." },

        { type: "h2", text: "Records" },
        { type: "p", text: "A record bundles several values without a dedicated class. Use them for small, local results; give data a real class once it travels across the app." },
        { type: "code", lang: "dart", code: recordsDart },

        { type: "h2", text: "Sealed classes" },
        { type: "p", text: "A sealed class can only be extended in its own file, so the compiler knows every possible subtype. That's exactly what UI states need:" },
        { type: "code", lang: "dart", code: sealedDart },

        { type: "h2", text: "Exhaustive switch expressions" },
        { type: "figure", Diagram: SealedSwitchDiagram, caption: "Because the state is sealed, the compiler checks that the switch handles every subtype. Add a new state and the build fails until the UI handles it." },
        { type: "code", lang: "dart", code: switchDart },
        { type: "p", text: "Order matters: the first matching case wins, so put specific patterns (an empty list, a stale flag) before general ones. The :final items syntax pulls the field into a variable with the same name." },

        { type: "h2", text: "More patterns" },
        { type: "code", lang: "dart", code: ifCaseDart },
        { type: "p", text: "Map and list patterns check structure and types at the same time, which is handy for small JSON payloads:" },
        { type: "code", lang: "dart", code: jsonDart },
        { type: "p", text: "For full models, code generation with freezed or json_serializable (Flutter in Production Part 3) is still the better choice." },

        { type: "h2", text: "Class modifiers" },
        { type: "p", text: "Modifiers make your intent explicit, which matters most in shared packages like a design system or an API client:" },
        { type: "code", lang: "dart", code: modifiersDart },

        { type: "h2", text: "Where these help most" },
        { type: "ul", items: [
            ["Bloc and Cubit states", "sealed classes plus switch remove whole classes of missed-state bugs."],
            ["Typed errors", "a sealed Failure hierarchy forces the UI to decide what to show for each failure."],
            ["Results", "records like (data, error) are fine locally, but prefer a sealed Result<T> across layers."],
            ["Events", "sealed events make a Bloc's on<Event> handlers easy to audit."],
        ] },
        { type: "p", text: "Next: drawing anything you want with CustomPainter, by building a live chart for a fleet dashboard." },
    ],
};

export default post;
