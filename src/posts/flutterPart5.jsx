// Flutter in Production series, Part 5. Content only: the title, date and other details are in ./index.js.
import { RouterTreeDiagram } from "./diagrams/flutterDiagrams";

const routerDart = `final router = GoRouter(
  initialLocation: '/inspections',
  refreshListenable: authNotifier, // re-run redirect when auth changes
  redirect: (context, state) {
    final loggedIn = authNotifier.isLoggedIn;
    final goingToLogin = state.matchedLocation == '/login';

    if (!loggedIn && !goingToLogin) {
      return '/login?from=\${Uri.encodeComponent(state.uri.toString())}';
    }
    if (loggedIn && goingToLogin) {
      return state.uri.queryParameters['from'] ?? '/inspections';
    }
    return null; // no redirect
  },
  routes: [
    GoRoute(path: '/login', builder: (_, __) => const LoginPage()),
    StatefulShellRoute.indexedStack(
      builder: (context, state, shell) => HomeShell(shell: shell),
      branches: [
        StatefulShellBranch(routes: [
          GoRoute(
            path: '/inspections',
            builder: (_, __) => const InspectionsPage(),
            routes: [
              GoRoute(
                path: ':id', // /inspections/42
                builder: (_, state) => InspectionDetailPage(id: state.pathParameters['id']!),
              ),
            ],
          ),
        ]),
        StatefulShellBranch(routes: [
          GoRoute(path: '/vehicles', builder: (_, __) => const VehiclesPage()),
        ]),
        StatefulShellBranch(routes: [
          GoRoute(path: '/profile', builder: (_, __) => const ProfilePage()),
        ]),
      ],
    ),
  ],
);`;

const shellDart = `class HomeShell extends StatelessWidget {
  const HomeShell({super.key, required this.shell});
  final StatefulNavigationShell shell;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: shell, // each tab keeps its own navigation stack and scroll position
      bottomNavigationBar: NavigationBar(
        selectedIndex: shell.currentIndex,
        onDestinationSelected: (i) => shell.goBranch(i, initialLocation: i == shell.currentIndex),
        destinations: const [
          NavigationDestination(icon: Icon(Icons.fact_check), label: 'Inspections'),
          NavigationDestination(icon: Icon(Icons.local_shipping), label: 'Vehicles'),
          NavigationDestination(icon: Icon(Icons.person), label: 'Profile'),
        ],
      ),
    );
  }
}`;

const typedDart = `@TypedGoRoute<InspectionDetailRoute>(path: '/inspections/:id')
class InspectionDetailRoute extends GoRouteData {
  const InspectionDetailRoute({required this.id});
  final String id;

  @override
  Widget build(BuildContext context, GoRouterState state) => InspectionDetailPage(id: id);
}

// Usage: a typo is now a compile error, not a blank screen
const InspectionDetailRoute(id: '42').go(context);`;

const manifest = `<!-- android/app/src/main/AndroidManifest.xml -->
<intent-filter android:autoVerify="true">
  <action android:name="android.intent.action.VIEW" />
  <category android:name="android.intent.category.DEFAULT" />
  <category android:name="android.intent.category.BROWSABLE" />
  <data android:scheme="https" android:host="app.example.com" />
</intent-filter>`;

const post = {
    blocks: [
        { type: "p", text: "Navigator.push works until the app needs deep links, a login guard, tabs that remember where you were, or a web build with real URLs. go_router, maintained by the Flutter team, handles all of these by making every screen addressable by a URL." },

        { type: "h2", text: "Think in URLs" },
        { type: "figure", Diagram: RouterTreeDiagram, caption: "The route tree: a redirect guards everything, and a shell route holds three tabs that each keep their own stack." },
        { type: "p", text: "Every screen has a path, like /inspections/42. Navigation becomes \"go to this location\", and deep links, notifications and the web address bar all work the same way for free." },

        { type: "h2", text: "Defining the router" },
        { type: "code", lang: "dart", code: routerDart },
        { type: "ul", items: [
            ["Nested routes", "/inspections/:id sits under /inspections, so the back button returns to the list."],
            ["redirect", "runs before every navigation. It's the one place that decides who can see what."],
            ["refreshListenable", "re-runs the redirect when the user logs in or out, so the app moves to the right screen on its own."],
        ] },
        { type: "p", text: "Keep the original destination in a from parameter. A user who taps a notification while logged out lands on the right screen after signing in, not on the home tab." },

        { type: "h2", text: "Tabs that keep their state" },
        { type: "p", text: "StatefulShellRoute gives each bottom tab its own navigation stack. Switching tabs and coming back keeps the scroll position and any screens the user had opened:" },
        { type: "code", lang: "dart", code: shellDart },
        { type: "p", text: "Tapping the current tab again returns to its first screen, which is what users expect on both Android and iOS." },

        { type: "h2", text: "go vs push" },
        { type: "ul", items: [
            ["context.go('/vehicles')", "replaces the stack to match the URL. Use it for top-level moves and deep links."],
            ["context.push('/inspections/42')", "adds a screen on top and can return a result when it's popped. Use it for detail screens and pickers."],
        ] },

        { type: "h2", text: "Typed routes" },
        { type: "p", text: "String paths are easy to mistype. go_router_builder generates a class per route, so parameters are checked by the compiler:" },
        { type: "code", lang: "dart", code: typedDart },

        { type: "h2", text: "Deep links" },
        { type: "p", text: "With routes defined, deep links only need platform setup. On Android, add an App Link intent filter and host an assetlinks.json file on your domain:" },
        { type: "code", lang: "xml", code: manifest },
        { type: "p", text: "On iOS, add the Associated Domains capability (applinks:app.example.com) and host an apple-app-site-association file. Test with adb shell am start -d and xcrun simctl openurl before every release, because broken deep links fail silently." },

        { type: "h2", text: "Common mistakes" },
        { type: "ul", items: [
            [null, "Navigating from inside a bloc. Emit a state, and let a BlocListener navigate."],
            [null, "Passing large objects through extra. They're lost on deep links and app restarts. Pass an ID and load the data."],
            [null, "Redirect loops. Always return null when the user is already where they should be."],
        ] },

        { type: "p", text: "In Part 6 we'll make sure all of this keeps working with unit, widget, golden and integration tests." },
    ],
};

export default post;
