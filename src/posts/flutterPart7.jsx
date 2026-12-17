// Flutter in Production series, Part 7. Content only: the title, date and other details are in ./index.js.
import { FrameBudgetDiagram } from "./diagrams/flutterDiagrams";

const constDart = `// Before: the whole card rebuilds every time the counter changes
Widget build(BuildContext context) {
  final count = context.watch<CartCubit>().state.count;
  return Column(children: [
    ProductImage(url: product.imageUrl),   // rebuilt for nothing
    ProductDetails(product: product),      // rebuilt for nothing
    Text('In cart: $count'),
  ]);
}

// After: only the text that depends on the count rebuilds
Widget build(BuildContext context) {
  return Column(children: [
    ProductImage(url: product.imageUrl),
    ProductDetails(product: product),
    BlocSelector<CartCubit, CartState, int>(
      selector: (state) => state.count,
      builder: (context, count) => Text('In cart: $count'),
    ),
  ]);
}`;

const listDart = `// Builds only the rows on screen, even with 10,000 items
ListView.builder(
  itemCount: inspections.length,
  itemExtent: 72, // fixed height: Flutter can skip measuring every row
  itemBuilder: (context, i) => InspectionTile(inspection: inspections[i]),
);`;

const imageDart = `CachedNetworkImage(
  imageUrl: tyre.photoUrl,
  memCacheWidth: 300, // decode at display size, not the 4000px original
  placeholder: (_, __) => const ColoredBox(color: Colors.black12),
  errorWidget: (_, __, ___) => const Icon(Icons.broken_image),
);`;

const isolateDart = `// Parsing a 5 MB JSON response on the UI thread drops frames.
// Isolate.run moves it to another thread and returns the result.
final inspections = await Isolate.run(() {
  final list = jsonDecode(body) as List<dynamic>;
  return list.map((e) => InspectionModel.fromJson(e as Map<String, dynamic>)).toList();
});`;

const commands = `flutter run --profile          # measure in profile mode, never debug
flutter build apk --analyze-size  # see what makes the app big`;

const post = {
    blocks: [
        { type: "p", text: "Flutter is fast by default, but it's easy to make it slow. The phones your users carry are often far weaker than the one on your desk, and a list that scrolls perfectly on a flagship can stutter on a budget Android device. This part is about finding performance problems with data rather than guesses, and fixing the common ones." },

        { type: "h2", text: "The frame budget" },
        { type: "figure", Diagram: FrameBudgetDiagram, caption: "At 60Hz each frame has about 16ms for both the UI thread and the raster thread. A frame that takes longer is dropped, and the user sees a stutter." },
        { type: "p", text: "Two threads matter. The UI thread runs your Dart code: build, layout and paint. The raster thread turns the result into pixels on the GPU. Either one going over budget causes jank, and the fixes are different, so first find out which one it is." },

        { type: "h2", text: "Measure first" },
        { type: "code", lang: "bash", code: commands },
        { type: "ul", items: [
            ["Profile mode", "debug mode is many times slower and tells you nothing about real performance. Always profile on a real, preferably low-end, device."],
            ["Performance overlay", "two graphs, UI and raster. Red bars are dropped frames."],
            ["DevTools Performance tab", "shows each frame's timeline, so you can see which build or paint took too long."],
            ["Rebuild stats", "the Flutter inspector can count widget rebuilds, which quickly exposes widgets rebuilding for no reason."],
        ] },

        { type: "h2", text: "Rebuild less" },
        { type: "p", text: "The most common UI-thread problem is rebuilding far more than changed. Push state down to the smallest widget that needs it:" },
        { type: "code", lang: "dart", code: constDart },
        { type: "ul", items: [
            [null, "Use const constructors wherever possible. Const widgets are never rebuilt."],
            [null, "Split big build methods into small widget classes, not helper methods. Classes can be skipped, methods can't."],
            [null, "Use buildWhen, BlocSelector or context.select so widgets only react to the fields they show."],
        ] },

        { type: "h2", text: "Lazy lists" },
        { type: "p", text: "A ListView with a children list builds every item up front. With hundreds of items, that's hundreds of widgets nobody can see:" },
        { type: "code", lang: "dart", code: listDart },

        { type: "h2", text: "Images and memory" },
        { type: "p", text: "A 12-megapixel photo decoded at full size uses about 48 MB of memory, even when shown as a thumbnail. Decode images at the size they're displayed:" },
        { type: "code", lang: "dart", code: imageDart },

        { type: "h2", text: "Heavy work off the UI thread" },
        { type: "p", text: "Parsing large JSON, processing images or sorting big lists on the UI thread blocks every frame until it finishes:" },
        { type: "code", lang: "dart", code: isolateDart },

        { type: "h2", text: "Raster-thread problems" },
        { type: "p", text: "If the raster graph is red, the GPU is struggling. The usual causes are expensive effects: Opacity and ClipPath over large areas, BackdropFilter blur, and big shadows. Prefer FadeTransition or a color with alpha over an Opacity widget, and avoid clipping when a rounded decoration does the same job. Impeller, Flutter's newer rendering engine, removes shader compilation jank on first run, so make sure it's enabled on the platforms you ship." },

        { type: "h2", text: "App size and startup" },
        { type: "ul", items: [
            [null, "Ship app bundles (AAB) so each device downloads only what it needs."],
            [null, "Use --split-debug-info and --obfuscate for release builds."],
            [null, "Compress images, prefer vector icons, and remove unused packages and fonts."],
            [null, "Keep main() fast: show the first screen, then initialize analytics and other services."],
        ] },

        { type: "p", text: "In the final part, Part 8, we'll automate building, signing and releasing the app with CI/CD." },
    ],
};

export default post;
