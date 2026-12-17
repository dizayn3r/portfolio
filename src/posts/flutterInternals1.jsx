// Flutter Under the Hood series, Part 1. Content only: the title, date and other details are in ./index.js.
import { ThreeTreesDiagram } from "./diagrams/flutterInternalsDiagrams";

const widgetDart = `// A widget is just an immutable description. Creating one is cheap.
class VehicleTile extends StatelessWidget {
  const VehicleTile({super.key, required this.vehicle});
  final Vehicle vehicle;

  @override
  Widget build(BuildContext context) => ListTile(
        title: Text(vehicle.number),
        subtitle: Text(vehicle.model),
      );
}`;

const keyBug = `// Bug: each tile keeps its own "expanded" state in a StatefulWidget.
// Remove the first vehicle and the second tile inherits the first tile's state,
// because Flutter matches elements by position and type.
Column(children: [for (final v in vehicles) ExpandableVehicleTile(vehicle: v)]);

// Fix: tell Flutter which element belongs to which item.
Column(children: [
  for (final v in vehicles) ExpandableVehicleTile(key: ValueKey(v.id), vehicle: v),
]);`;

const contextDart = `// BuildContext IS the element. Looking "up the tree" means walking element parents.
final theme = Theme.of(context);          // finds the nearest Theme above this element
final bloc = context.read<InspectionsBloc>();

// Common mistake: using a context from above the provider you need.
Widget build(BuildContext context) {
  return BlocProvider(
    create: (_) => InspectionsBloc(),
    child: Builder(
      // This inner context is below BlocProvider, so read() finds the bloc.
      builder: (inner) => ElevatedButton(
        onPressed: () => inner.read<InspectionsBloc>().add(const InspectionsRequested()),
        child: const Text('Refresh'),
      ),
    ),
  );
}`;

const constDart = `// const widgets are created once and reused, so Flutter can skip
// rebuilding their whole subtree when the parent rebuilds.
const Padding(
  padding: EdgeInsets.all(16),
  child: Text('No inspections yet'),
);`;

const post = {
    blocks: [
        { type: "p", text: "Most Flutter bugs that feel like magic (state jumping between list items, a context that can't find a provider, a widget that rebuilds far too often) make sense once you know what Flutter does with your widgets. This series looks under the hood. Part 1 starts with the core idea: Flutter keeps three trees, not one." },

        { type: "h2", text: "Widgets, elements and render objects" },
        { type: "figure", Diagram: ThreeTreesDiagram, caption: "Widgets are cheap descriptions rebuilt all the time. Elements are long-lived and hold state. Render objects do layout and painting." },
        { type: "ul", items: [
            ["Widget", "an immutable configuration: \"a ListTile with this title\". Rebuilt freely, often many times a second."],
            ["Element", "a widget's place in the tree. It lives across rebuilds, holds the State of stateful widgets, and decides what to update."],
            ["RenderObject", "the object that actually measures, positions and paints. Expensive, so Flutter reuses it whenever it can."],
        ] },
        { type: "code", lang: "dart", code: widgetDart },
        { type: "p", text: "When build runs again, Flutter doesn't throw the screen away. It walks the new widgets alongside the existing elements and, for each one, asks: same type and same key as before? If so, the element stays and simply receives the new widget, and its render object gets updated properties. Only when the type or key changes does Flutter dispose the old element and create a new one." },

        { type: "h2", text: "Why keys matter" },
        { type: "p", text: "Because elements are matched by position, type and key, lists of stateful widgets need keys whenever items can be added, removed or reordered:" },
        { type: "code", lang: "dart", code: keyBug },
        { type: "ul", items: [
            ["ValueKey", "use a stable ID from your data. This is the right choice almost every time."],
            ["ObjectKey", "when the identity of the object itself is what matters."],
            ["UniqueKey", "forces a new element on every build. Useful to reset state deliberately, harmful by accident."],
            ["GlobalKey", "lets an element move anywhere in the tree and be found from outside. Powerful but expensive; prefer other tools."],
        ] },

        { type: "h2", text: "BuildContext is the element" },
        { type: "p", text: "BuildContext is an interface that Element implements. Every Theme.of, MediaQuery.of or context.read call walks up from that element to find the nearest matching ancestor. That's why the context you use matters:" },
        { type: "code", lang: "dart", code: contextDart },

        { type: "h2", text: "What this means for performance" },
        { type: "p", text: "Rebuilding widgets is cheap; updating render objects that changed is the real work. So the goal isn't to avoid build entirely, it's to keep rebuilds small and stop them early:" },
        { type: "code", lang: "dart", code: constDart },
        { type: "ul", items: [
            [null, "Use const constructors wherever you can. An identical const widget lets Flutter skip its subtree."],
            [null, "Split big build methods into smaller widget classes (not helper methods), so each part rebuilds on its own."],
            [null, "Push state down: keep it in the smallest widget that needs it."],
            [null, "Use buildWhen and select in BLoC (Flutter in Production Part 2) so only the widgets whose data changed rebuild."],
        ] },
        { type: "p", text: "Next: Dart's event loop, futures, streams and isolates, and why await doesn't mean \"runs in the background\"." },
    ],
};

export default post;
