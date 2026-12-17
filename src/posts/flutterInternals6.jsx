// Flutter Under the Hood series, Part 6. Content only: the title, date and other details are in ./index.js.
import { ThemeLookupDiagram } from "./diagrams/flutterInternalsDiagrams";

const tokensDart = `// Primitive tokens: raw values, never used directly in widgets.
abstract final class Palette {
  static const blue600 = Color(0xFF2563EB);
  static const green600 = Color(0xFF16A34A);
  static const amber500 = Color(0xFFF59E0B);
  static const red600 = Color(0xFFDC2626);
}

abstract final class Space {
  static const xs = 4.0, sm = 8.0, md = 16.0, lg = 24.0, xl = 32.0;
}`;

const extensionDart = `// Semantic tokens Material doesn't have, as a ThemeExtension.
@immutable
class StatusColors extends ThemeExtension<StatusColors> {
  const StatusColors({required this.pass, required this.warn, required this.fail});
  final Color pass, warn, fail;

  @override
  StatusColors copyWith({Color? pass, Color? warn, Color? fail}) =>
      StatusColors(pass: pass ?? this.pass, warn: warn ?? this.warn, fail: fail ?? this.fail);

  // lerp makes theme switches animate smoothly.
  @override
  StatusColors lerp(StatusColors? other, double t) => other == null
      ? this
      : StatusColors(
          pass: Color.lerp(pass, other.pass, t)!,
          warn: Color.lerp(warn, other.warn, t)!,
          fail: Color.lerp(fail, other.fail, t)!,
        );
}`;

const themeDart = `ThemeData buildTheme(Brightness brightness) {
  final scheme = ColorScheme.fromSeed(seedColor: Palette.blue600, brightness: brightness);
  final dark = brightness == Brightness.dark;

  return ThemeData(
    colorScheme: scheme,
    textTheme: GoogleFonts.interTextTheme(),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        minimumSize: const Size(64, 48),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      ),
    ),
    cardTheme: CardTheme(
      elevation: 0,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: scheme.outlineVariant),
      ),
    ),
    extensions: [
      StatusColors(
        pass: dark ? const Color(0xFF4ADE80) : Palette.green600,
        warn: Palette.amber500,
        fail: dark ? const Color(0xFFF87171) : Palette.red600,
      ),
    ],
  );
}`;

const usageDart = `extension ThemeX on BuildContext {
  ColorScheme get colors => Theme.of(this).colorScheme;
  TextTheme get text => Theme.of(this).textTheme;
  StatusColors get status => Theme.of(this).extension<StatusColors>()!;
}

// In a widget: semantic names only, no hex codes.
Icon(Icons.check_circle, color: context.status.pass);
Text('Inspection passed', style: context.text.titleMedium);`;

const localOverride = `// Theme is an InheritedWidget, so you can override it for one subtree.
Theme(
  data: Theme.of(context).copyWith(
    colorScheme: Theme.of(context).colorScheme.copyWith(primary: context.status.fail),
  ),
  child: const DangerZoneSection(), // every button inside turns red
);`;

const post = {
    blocks: [
        { type: "p", text: "The Design Systems series on this site covered tokens, components and theming on the web. This last Under the Hood post brings the same ideas to Flutter: how Theme works internally, and how to build a themeable design system on top of it with ThemeData and ThemeExtension." },

        { type: "h2", text: "How Theme.of works" },
        { type: "figure", Diagram: ThemeLookupDiagram, caption: "Theme is an InheritedWidget. Theme.of(context) finds the nearest one above the widget and registers a dependency, so only widgets that read the theme rebuild when it changes." },
        { type: "p", text: "MaterialApp inserts a Theme near the top of the tree. When a widget calls Theme.of(context), its element (Part 1) looks up the nearest Theme ancestor in constant time and records that it depends on it. Change the theme, for example by switching to dark mode, and Flutter rebuilds exactly those dependent widgets. The same mechanism powers MediaQuery, Directionality and providers." },

        { type: "h2", text: "Tokens as Dart constants" },
        { type: "p", text: "Start with primitive tokens, just like on the web (Design Systems Part 2):" },
        { type: "code", lang: "dart", code: tokensDart },

        { type: "h2", text: "Semantic tokens with ThemeExtension" },
        { type: "p", text: "Material's ColorScheme covers primary, surface, error and so on, but apps need their own meanings, like the pass, warn and fail colors of an inspection. ThemeExtension adds them to the theme so they switch with light and dark mode:" },
        { type: "code", lang: "dart", code: extensionDart },

        { type: "h2", text: "Building the theme" },
        { type: "p", text: "Generate a ColorScheme from a seed color, then set component themes once, so every button and card follows the system without any per-screen styling:" },
        { type: "code", lang: "dart", code: themeDart },

        { type: "h2", text: "Using it in widgets" },
        { type: "p", text: "A small extension keeps widget code short and readable:" },
        { type: "code", lang: "dart", code: usageDart },
        { type: "p", text: "Add a lint rule or code review check against Color(0x...) and raw numbers outside the theme files. It's the easiest way to stop the system drifting." },

        { type: "h2", text: "Local overrides" },
        { type: "code", lang: "dart", code: localOverride },

        { type: "h2", text: "Sharing it across apps" },
        { type: "ul", items: [
            ["A package", "put tokens, theme and shared components in their own package, versioned like any other (Design Systems Part 6)."],
            ["Widgetbook", "a component catalog for Flutter, like Storybook on the web, for reviewing every component in every state."],
            ["Golden tests", "for each component in light and dark mode, so theme changes show up as visual diffs (Flutter in Production Part 6)."],
            ["Figma sync", "export tokens from Figma as JSON and generate the Dart constants, so design and code never disagree."],
        ] },

        { type: "h2", text: "Wrapping up" },
        { type: "p", text: "Across six posts we've looked at the three trees, the event loop and isolates, Dart 3's type system, custom painting, the layout protocol and theming. None of it is needed to write a first Flutter app, but all of it shows up when an app gets big. Thanks for reading." },
    ],
};

export default post;
