// Flutter Under the Hood series, Part 5. Content only: the title, date and other details are in ./index.js.
import { ConstraintsDiagram } from "./diagrams/flutterInternalsDiagrams";

const overflowDart = `// "A RenderFlex overflowed by 84 pixels on the right."
Row(children: [
  const Icon(Icons.local_shipping),
  Text(vehicle.longDescription), // Row gives children unbounded width, so Text never wraps
]);

// Fix: let the text take the remaining space, and wrap or fade inside it.
Row(children: [
  const Icon(Icons.local_shipping),
  const SizedBox(width: 8),
  Expanded(child: Text(vehicle.longDescription, overflow: TextOverflow.ellipsis)),
]);`;

const unboundedDart = `// "Vertical viewport was given unbounded height."
Column(children: [
  const Header(),
  ListView(children: items), // Column gives unbounded height; ListView wants to fill it
]);

// Fix: tell the list how much space it gets.
Column(children: [
  const Header(),
  Expanded(child: ListView(children: items)),
]);`;

const sizedDart = `// Asking for a size is a request, not a command.
Center(
  child: SizedBox(width: 2000, height: 50, child: ColoredBox(color: Colors.blue)),
); // on a 400px-wide screen the box is 400 wide: the parent's max wins

// ConstrainedBox can only tighten what the parent allows.
ConstrainedBox(
  constraints: const BoxConstraints(maxWidth: 600),
  child: const ArticleBody(), // readable width on tablets and desktop
);`;

const slivers = `CustomScrollView(slivers: [
  const SliverAppBar.large(title: Text('Fleet')),
  SliverToBoxAdapter(child: FleetSummary(stats)),         // a normal widget inside
  SliverPersistentHeader(pinned: true, delegate: FilterBar()),
  SliverList.builder(                                        // lazy: builds only visible rows
    itemCount: vehicles.length,
    itemBuilder: (_, i) => VehicleTile(vehicle: vehicles[i]),
  ),
  SliverGrid.count(crossAxisCount: 2, children: [for (final d in depots) DepotCard(d)]),
]);`;

const customLayout = `// When no combination of widgets gives the layout you need:
// a row that puts as many chips as fit, then a "+N" counter.
class ChipOverflowRow extends MultiChildRenderObjectWidget { ... }

class RenderChipOverflowRow extends RenderBox
    with ContainerRenderObjectMixin<RenderBox, ChipParentData> {
  @override
  void performLayout() {
    var x = 0.0;
    for (var child = firstChild; child != null; child = childAfter(child)) {
      child.layout(BoxConstraints.loose(constraints.biggest), parentUsesSize: true);
      // position each child, stop when the next one wouldn't fit...
      x += child.size.width + 8;
    }
    size = constraints.constrain(Size(x, 32));
  }
}`;

const post = {
    blocks: [
        { type: "p", text: "Almost every Flutter layout error (yellow-and-black overflow stripes, \"unbounded height\", a SizedBox that ignores its size) comes from one rule that's easy to miss. Once it clicks, layout stops being trial and error." },

        { type: "h2", text: "Constraints go down, sizes go up, parent sets position" },
        { type: "figure", Diagram: ConstraintsDiagram, caption: "A parent passes constraints (min and max width and height) to each child. The child picks a size within them and reports it back. Then the parent decides where the child goes." },
        { type: "p", text: "Layout is a single pass down and back up the render tree. A widget never chooses its own position, and it can't be bigger than its parent allows. Constraints come in two flavours: tight (min equals max, so there's exactly one allowed size) and loose (min is zero). Constraints can also be unbounded: a max of infinity." },

        { type: "h2", text: "Why SizedBox seems to be ignored" },
        { type: "code", lang: "dart", code: sizedDart },
        { type: "p", text: "The root of the app gets tight constraints equal to the screen. That's why a Container at the top of a screen always fills it, whatever width you give it. Wrap it in Center or Align, which loosen constraints, and the size you asked for applies again." },

        { type: "h2", text: "Overflow in rows and columns" },
        { type: "p", text: "Row and Column lay out non-flexible children with unbounded space along their main axis, so a long Text never wraps on its own:" },
        { type: "code", lang: "dart", code: overflowDart },
        { type: "p", text: "Expanded and Flexible are how a child says \"give me a share of what's left\". They're laid out after the fixed children, with tight or loose constraints for the remaining space." },

        { type: "h2", text: "Unbounded height" },
        { type: "p", text: "The reverse problem: scrollable widgets want to be as big as the space they're given, and a Column gives them infinite space:" },
        { type: "code", lang: "dart", code: unboundedDart },
        { type: "p", text: "Avoid shrinkWrap: true as a fix. It makes the list lay out every item up front, which is slow for long lists." },

        { type: "h2", text: "Slivers" },
        { type: "p", text: "Inside a scroll view, layout uses sliver constraints instead of boxes: how much has been scrolled, and how much space is visible. That's what lets lists build only the visible items, and lets app bars shrink and pin. Mixing different scrolling pieces in one smooth scroll is what CustomScrollView is for:" },
        { type: "code", lang: "dart", code: slivers },

        { type: "h2", text: "Custom layout" },
        { type: "p", text: "For layouts no combination of widgets can express, CustomMultiChildLayout or Flow are the easy options. For full control, write a RenderBox and implement performLayout:" },
        { type: "code", lang: "dart", code: customLayout },
        { type: "p", text: "It's rarely needed, but knowing how performLayout works makes every built-in widget easier to reason about: each one is just a render object applying this same protocol." },

        { type: "h2", text: "Debugging layout" },
        { type: "ul", items: [
            ["Widget inspector", "in DevTools, select a widget to see the exact constraints it received and the size it chose."],
            ["Layout explorer", "shows flex factors and lets you try changes to Row and Column live."],
            ["debugPaintSizeEnabled", "draws every render box's outline, padding and baseline on screen."],
        ] },
        { type: "p", text: "Next and last: theming internals, and how to build a Flutter design system with ThemeData and ThemeExtension." },
    ],
};

export default post;
