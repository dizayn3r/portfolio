// Flutter in Production series, Part 6. Content only: the title, date and other details are in ./index.js.
import { TestingPyramidDiagram } from "./diagrams/flutterDiagrams";

const unitDart = `void main() {
  group('Inspection', () {
    test('needs replacement below the legal tread depth', () {
      const worn = Inspection(id: '1', vehicleNo: 'HR26AB1234', treadDepthMm: 1.4);
      expect(worn.needsReplacement, isTrue);
    });

    test('does not need replacement at the limit', () {
      const ok = Inspection(id: '2', vehicleNo: 'HR26AB1234', treadDepthMm: 1.6);
      expect(ok.needsReplacement, isFalse);
    });
  });
}`;

const widgetDart = `class MockInspectionsBloc extends MockBloc<InspectionsEvent, InspectionsState>
    implements InspectionsBloc {}

testWidgets('shows a retry button when loading fails', (tester) async {
  final bloc = MockInspectionsBloc();
  when(() => bloc.state).thenReturn(const InspectionsError('No internet connection.'));

  await tester.pumpWidget(MaterialApp(
    home: BlocProvider<InspectionsBloc>.value(value: bloc, child: const InspectionsView()),
  ));

  expect(find.text('No internet connection.'), findsOneWidget);
  await tester.tap(find.widgetWithText(FilledButton, 'Retry'));
  verify(() => bloc.add(any(that: isA<InspectionsRefreshed>()))).called(1);
});`;

const goldenDart = `testWidgets('inspection card, worn tyre, dark theme', (tester) async {
  await tester.pumpWidget(MaterialApp(
    theme: AppTheme.dark,
    home: const Scaffold(body: InspectionCard(inspection: wornInspection)),
  ));

  await expectLater(
    find.byType(InspectionCard),
    matchesGoldenFile('goldens/inspection_card_worn_dark.png'),
  );
});`;

const integrationDart = `// integration_test/inspection_flow_test.dart
void main() {
  IntegrationTestWidgetsFlutterBinding.ensureInitialized();

  testWidgets('inspector can record an inspection offline', (tester) async {
    await app.main(config: AppConfig.test(mockApi: true, offline: true));
    await tester.pumpAndSettle();

    await tester.tap(find.text('New inspection'));
    await tester.pumpAndSettle();
    await tester.enterText(find.byKey(const Key('vehicleNo')), 'HR26AB1234');
    await tester.enterText(find.byKey(const Key('treadDepth')), '1.4');
    await tester.tap(find.text('Save'));
    await tester.pumpAndSettle();

    expect(find.text('Needs replacement'), findsOneWidget);
    expect(find.text('Waiting to sync'), findsOneWidget);
  });
}`;

const commands = `flutter test --coverage                     # unit, bloc, widget and golden tests
flutter test --update-goldens               # after an intended visual change
flutter test integration_test -d <device>   # full flows on a device or emulator`;

const post = {
    blocks: [
        { type: "p", text: "Tests are what let a team ship on Friday without fear. But not all tests are equal: some run in milliseconds and catch logic bugs, others take minutes and catch broken flows. A good strategy uses each kind where it's strongest." },

        { type: "h2", text: "The testing pyramid" },
        { type: "figure", Diagram: TestingPyramidDiagram, caption: "Many fast tests at the bottom, a few slow end-to-end tests at the top." },
        { type: "p", text: "The architecture from Part 1 is what makes this possible. Because business logic lives in plain Dart and dependencies are injected, most code can be tested without a device." },

        { type: "h2", text: "Unit tests: domain and data" },
        { type: "p", text: "Test entities, use cases, model parsing and repositories with mocked data sources. Pay most attention to edge cases, like values exactly at a limit:" },
        { type: "code", lang: "dart", code: unitDart },
        { type: "p", text: "For repositories, use mocktail to mock the API and assert that a DioException becomes the right typed failure. For blocs, use bloc_test as shown in Part 2." },

        { type: "h2", text: "Widget tests: one screen at a time" },
        { type: "p", text: "Render a screen with a mocked bloc in a specific state, and check what the user sees and what happens when they tap:" },
        { type: "code", lang: "dart", code: widgetDart },
        { type: "p", text: "Split screens into a page (which creates the bloc) and a view (which only reads it). The view is then trivial to test with any state you like." },

        { type: "h2", text: "Golden tests: catch visual regressions" },
        { type: "p", text: "Golden tests render a widget to an image and compare it with a saved reference. They catch the bugs that other tests miss: a padding change, a wrong color in dark mode, text overflowing on small screens." },
        { type: "code", lang: "dart", code: goldenDart },
        { type: "ul", items: [
            [null, "Test each important component in light and dark themes and at a large text scale."],
            [null, "Fonts render slightly differently on macOS and Linux, so generate and compare goldens on the same platform, usually in CI. Packages like alchemist help."],
            [null, "Review golden diffs in pull requests just like code."],
        ] },

        { type: "h2", text: "Integration tests: the critical flows" },
        { type: "p", text: "Integration tests run the real app on a device or emulator. They're slow, so keep them for the flows that would hurt most if broken: login, the main task, payment, offline sync." },
        { type: "code", lang: "dart", code: integrationDart },
        { type: "p", text: "Run the app against a mock API in tests. Tests that depend on a real staging server fail for reasons that have nothing to do with your code." },

        { type: "h2", text: "Running tests" },
        { type: "code", lang: "bash", code: commands },

        { type: "h2", text: "What to aim for" },
        { type: "ul", items: [
            ["Domain and data", "close to full coverage. This is where bugs are cheapest to catch."],
            ["Blocs", "every event, including the error path."],
            ["Widgets", "each state of every important screen."],
            ["Integration", "3 to 10 critical flows, not every screen."],
        ] },
        { type: "p", text: "Coverage numbers are a guide, not a goal. A test that checks behaviour users depend on is worth more than ten tests that only check a widget exists." },

        { type: "p", text: "In Part 7 we'll look at performance: finding jank with DevTools, avoiding unnecessary rebuilds, and keeping the app smooth on low-end phones." },
    ],
};

export default post;
