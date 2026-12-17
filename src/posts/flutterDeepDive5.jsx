// Flutter Deep Dives series, Part 5. Content only: the title, date and other details are in ./index.js.
import { L10nPipelineDiagram } from "./diagrams/flutterDeepDiveDiagrams";

const pubspec = `# pubspec.yaml
dependencies:
  flutter_localizations:
    sdk: flutter
  intl: any

flutter:
  generate: true

# l10n.yaml
arb-dir: lib/l10n
template-arb-file: app_en.arb
output-localization-file: app_localizations.dart`;

const arbEn = `{
  "inspectionsTitle": "Inspections",
  "tyresNeedReplacement": "{count, plural, =0{No tyres need replacing} =1{1 tyre needs replacing} other{{count} tyres need replacing}}",
  "@tyresNeedReplacement": {
    "placeholders": { "count": { "type": "int" } }
  },
  "lastSynced": "Last synced {time}",
  "@lastSynced": {
    "placeholders": { "time": { "type": "DateTime", "format": "jm" } }
  }
}`;

const arbHi = `{
  "inspectionsTitle": "निरीक्षण",
  "tyresNeedReplacement": "{count, plural, =0{किसी टायर को बदलने की ज़रूरत नहीं} =1{1 टायर बदलना है} other{{count} टायर बदलने हैं}}",
  "lastSynced": "अंतिम सिंक {time}"
}`;

const usageDart = `MaterialApp.router(
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  supportedLocales: AppLocalizations.supportedLocales,
  routerConfig: router,
);

// In any widget:
final l10n = AppLocalizations.of(context)!;
Text(l10n.tyresNeedReplacement(wornCount));
Text(l10n.lastSynced(syncedAt));                         // time formatted for the locale
Text(NumberFormat.currency(locale: 'en_IN', symbol: '₹').format(1250000)); // ₹12,50,000.00`;

const semanticsDart = `// Icon-only buttons need a label, or screen readers just say "button".
IconButton(
  icon: const Icon(Icons.sync),
  tooltip: l10n.syncNow, // also used as the accessibility label
  onPressed: sync,
);

// Group related text so it's read as one sentence, not five fragments.
MergeSemantics(
  child: ListTile(
    leading: const Icon(Icons.tire_repair),
    title: Text(inspection.vehicleNo),
    subtitle: Text(l10n.treadDepth(inspection.treadDepthMm)),
  ),
);

// Describe what a custom visual means.
Semantics(
  label: l10n.treadGaugeLabel(inspection.treadDepthMm),
  child: TreadDepthGauge(value: inspection.treadDepthMm),
);`;

const a11yTest = `testWidgets('inspection screen meets accessibility guidelines', (tester) async {
  final handle = tester.ensureSemantics();
  await tester.pumpWidget(const TestApp(child: InspectionsView()));

  await expectLater(tester, meetsGuideline(androidTapTargetGuideline)); // 48x48 targets
  await expectLater(tester, meetsGuideline(iOSTapTargetGuideline));     // 44x44 targets
  await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
  await expectLater(tester, meetsGuideline(textContrastGuideline));
  handle.dispose();
});`;

const post = {
    blocks: [
        { type: "p", text: "An app that only works in English for people with perfect eyesight leaves a lot of users behind. In India alone, most people prefer a language other than English, and many use larger text or a screen reader. Localization and accessibility are much cheaper to build in from the start than to add later." },

        { type: "h2", text: "How localization works in Flutter" },
        { type: "figure", Diagram: L10nPipelineDiagram, caption: "Translations live in ARB files. Flutter generates a typed AppLocalizations class, and widgets ask it for text in the user's language." },

        { type: "h2", text: "Setup" },
        { type: "code", lang: "yaml", code: pubspec },

        { type: "h2", text: "ARB files" },
        { type: "p", text: "Each language gets one ARB file. The English template describes placeholders and plurals:" },
        { type: "code", lang: "json", code: arbEn },
        { type: "p", text: "Other languages only need the translated strings:" },
        { type: "code", lang: "json", code: arbHi },
        { type: "p", text: "Use ICU plurals instead of building strings with if statements. Plural rules differ a lot between languages, and translators can only get them right if the whole sentence is in the ARB file." },

        { type: "h2", text: "Using translations" },
        { type: "code", lang: "dart", code: usageDart },
        { type: "ul", items: [
            [null, "Never concatenate translated pieces. Word order changes between languages."],
            [null, "Format dates, numbers and currency with intl for the user's locale, never by hand."],
            [null, "Leave room in layouts: German and Hindi strings are often much longer than English."],
            [null, "For Arabic or Urdu, test right-to-left layouts, and use EdgeInsetsDirectional so padding flips correctly."],
        ] },

        { type: "h2", text: "Accessibility: screen readers" },
        { type: "p", text: "TalkBack and VoiceOver read Flutter's semantics tree. Standard widgets fill it in automatically, but icons, images and custom visuals need help:" },
        { type: "code", lang: "dart", code: semanticsDart },
        { type: "p", text: "Turn on TalkBack or VoiceOver and try to complete your app's main task with your eyes closed. It's the quickest way to find what's missing." },

        { type: "h2", text: "Text size, contrast and touch targets" },
        { type: "ul", items: [
            ["Large text", "test with the system text size at 200%. Avoid fixed heights on anything that holds text, and let rows wrap."],
            ["Contrast", "body text needs a 4.5:1 contrast ratio with its background in both light and dark themes."],
            ["Touch targets", "at least 48×48 on Android and 44×44 on iOS, even if the icon is smaller."],
            ["Not just color", "show errors and statuses with text or icons as well as color."],
        ] },

        { type: "h2", text: "Test it automatically" },
        { type: "p", text: "Flutter has built-in accessibility checks you can run in widget tests:" },
        { type: "code", lang: "dart", code: a11yTest },

        { type: "p", text: "Next and last in Deep Dives: responsive and adaptive layouts for tablets, foldables, web and desktop." },
    ],
};

export default post;
