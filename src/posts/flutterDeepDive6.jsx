// Flutter Deep Dives series, Part 6. Content only: the title, date and other details are in ./index.js.
import { BreakpointsDiagram } from "./diagrams/flutterDeepDiveDiagrams";

const breakpointsDart = `enum WindowSize { compact, medium, expanded }

extension WindowSizeX on BuildContext {
  WindowSize get windowSize {
    final width = MediaQuery.sizeOf(this).width; // rebuilds only when the size changes
    if (width < 600) return WindowSize.compact;
    if (width < 840) return WindowSize.medium;
    return WindowSize.expanded;
  }
}`;

const shellDart = `class AdaptiveShell extends StatelessWidget {
  const AdaptiveShell({super.key, required this.shell});
  final StatefulNavigationShell shell;

  @override
  Widget build(BuildContext context) {
    final size = context.windowSize;
    final destinations = AppDestinations.all;

    if (size == WindowSize.compact) {
      return Scaffold(
        body: shell,
        bottomNavigationBar: NavigationBar(
          selectedIndex: shell.currentIndex,
          onDestinationSelected: shell.goBranch,
          destinations: [for (final d in destinations) d.toBarItem()],
        ),
      );
    }

    return Scaffold(
      body: Row(children: [
        NavigationRail(
          extended: size == WindowSize.expanded, // labels next to icons on wide screens
          selectedIndex: shell.currentIndex,
          onDestinationSelected: shell.goBranch,
          destinations: [for (final d in destinations) d.toRailItem()],
        ),
        const VerticalDivider(width: 1),
        Expanded(child: shell),
      ]),
    );
  }
}`;

const listDetailDart = `class InspectionsScreen extends StatelessWidget {
  const InspectionsScreen({super.key, this.selectedId});
  final String? selectedId;

  @override
  Widget build(BuildContext context) {
    if (context.windowSize != WindowSize.expanded) {
      // Phones: list only. Tapping pushes /inspections/:id as a separate screen.
      return const InspectionList();
    }
    // Wide screens: list and detail side by side.
    return Row(children: [
      const SizedBox(width: 360, child: InspectionList()),
      const VerticalDivider(width: 1),
      Expanded(
        child: selectedId == null
            ? const EmptyDetail(message: 'Select an inspection')
            : InspectionDetail(id: selectedId!),
      ),
    ]);
  }
}`;

const layoutBuilderDart = `// Adapt a component to the space its parent gives it, not the whole screen.
LayoutBuilder(builder: (context, constraints) {
  final columns = (constraints.maxWidth / 280).floor().clamp(1, 4);
  return GridView.builder(
    gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
      crossAxisCount: columns,
      childAspectRatio: 1.4,
    ),
    itemCount: vehicles.length,
    itemBuilder: (_, i) => VehicleCard(vehicle: vehicles[i]),
  );
});`;

const post = {
    blocks: [
        { type: "p", text: "Flutter runs on phones, tablets, foldables, the web and desktop from one codebase, but a phone layout stretched across a 13-inch screen isn't a tablet app. This last Deep Dive is about layouts that adapt: using the extra space well on big screens while staying comfortable on small ones." },

        { type: "h2", text: "Responsive vs adaptive" },
        { type: "ul", items: [
            ["Responsive", "the same layout resizes to fit: columns grow, text wraps, images scale."],
            ["Adaptive", "the layout changes to suit the device: bottom navigation becomes a side rail, one screen becomes two panes, touch targets adjust for a mouse."],
        ] },
        { type: "p", text: "Good apps do both. Most of the work is deciding what should change at each size." },

        { type: "h2", text: "Breakpoints" },
        { type: "figure", Diagram: BreakpointsDiagram, caption: "Material 3 window size classes: bottom navigation on phones, a navigation rail on medium screens, and list and detail side by side on large screens." },
        { type: "p", text: "Base decisions on the window's width, not on the device type. A tablet in split-screen is a compact window, and a desktop window can be any size:" },
        { type: "code", lang: "dart", code: breakpointsDart },

        { type: "h2", text: "Adaptive navigation" },
        { type: "p", text: "Building on the go_router shell from Flutter in Production Part 5, swap the bottom bar for a navigation rail when there's room:" },
        { type: "code", lang: "dart", code: shellDart },
        { type: "p", text: "Because each tab keeps its own navigation stack, resizing the window or unfolding a phone switches the layout without losing the user's place." },

        { type: "h2", text: "List and detail" },
        { type: "p", text: "On a wide screen, showing a list and the selected item side by side saves a lot of back-and-forth:" },
        { type: "code", lang: "dart", code: listDetailDart },
        { type: "p", text: "Keep the selected ID in the URL (/inspections/42) on every size. Then rotating a tablet or resizing a browser window keeps the same item open." },

        { type: "h2", text: "Components that adapt to their space" },
        { type: "p", text: "Screen width decides the overall layout. Inside it, components should adapt to the space their parent gives them, using LayoutBuilder:" },
        { type: "code", lang: "dart", code: layoutBuilderDart },

        { type: "h2", text: "Beyond width" },
        { type: "ul", items: [
            ["Foldables", "avoid placing content across the hinge. MediaQuery's displayFeatures tells you where it is."],
            ["Mouse and keyboard", "add hover states, right-click menus where they help, keyboard shortcuts with Shortcuts and Actions, and visible focus."],
            ["Text width", "limit reading text to about 70 characters per line with a max-width; full-width paragraphs on desktop are hard to read."],
            ["Platform conventions", "use adaptive constructors like Switch.adaptive so controls feel native on iOS, Android, macOS and Windows."],
        ] },

        { type: "h2", text: "Testing layouts" },
        { type: "p", text: "Run golden tests (Flutter in Production Part 6) at several sizes: a small phone, a large phone, a tablet in both orientations and a desktop window. Layout bugs at sizes nobody on the team uses daily are the ones that reach production." },

        { type: "h2", text: "Wrapping up Deep Dives" },
        { type: "p", text: "Across six Deep Dives we covered animation, native code, push notifications, security, localization and accessibility, and adaptive layouts. Together with the Flutter in Production series, that's the full path from a new project to a polished app on every screen. Thanks for reading." },
        { type: "p", text: "Curious how Flutter itself works? The next series, Flutter Under the Hood, covers the widget and render trees, the event loop, Dart 3, painting, layout and theming.", link: { href: "#/blog/flutter-internals-1", label: "Start with Under the Hood Part 1" } },
    ],
};

export default post;
