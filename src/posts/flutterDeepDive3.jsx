// Flutter Deep Dives series, Part 3. Content only: the title, date and other details are in ./index.js.
import { PushFlowDiagram } from "./diagrams/flutterDeepDiveDiagrams";

const setupDart = `@pragma('vm:entry-point') // keeps it alive in release builds
Future<void> _onBackgroundMessage(RemoteMessage message) async {
  await Firebase.initializeApp();
  // Runs in a separate isolate: no UI, no app state. Save data, don't show screens.
}

Future<void> setupPush() async {
  FirebaseMessaging.onBackgroundMessage(_onBackgroundMessage);

  final messaging = FirebaseMessaging.instance;
  final settings = await messaging.requestPermission(alert: true, badge: true, sound: true);
  if (settings.authorizationStatus == AuthorizationStatus.denied) return;

  final token = await messaging.getToken();
  if (token != null) await api.registerDevice(token);
  messaging.onTokenRefresh.listen(api.registerDevice); // tokens change: keep the backend updated
}`;

const foregroundDart = `final _local = FlutterLocalNotificationsPlugin();

const _channel = AndroidNotificationChannel(
  'inspections', 'Inspection updates',
  description: 'Results and reminders for your inspections',
  importance: Importance.high,
);

void listenInForeground() {
  // When the app is open, the system doesn't show a notification. Show one yourself.
  FirebaseMessaging.onMessage.listen((message) {
    final n = message.notification;
    if (n == null) return;
    _local.show(
      message.hashCode,
      n.title,
      n.body,
      NotificationDetails(android: AndroidNotificationDetails(_channel.id, _channel.name)),
      payload: message.data['route'],
    );
  });
}`;

const tapDart = `Future<void> handleNotificationTaps(GoRouter router) async {
  // App was terminated and opened by tapping a notification
  final initial = await FirebaseMessaging.instance.getInitialMessage();
  if (initial != null) _open(router, initial);

  // App was in the background
  FirebaseMessaging.onMessageOpenedApp.listen((m) => _open(router, m));
}

void _open(GoRouter router, RemoteMessage message) {
  final route = message.data['route']; // e.g. "/inspections/42"
  if (route is String && route.startsWith('/')) router.go(route);
}`;

const payloadJson = `{
  "message": {
    "token": "<device token>",
    "notification": {
      "title": "Inspection failed",
      "body": "HR26AB1234: front-left tyre below 1.6mm"
    },
    "data": { "route": "/inspections/42" },
    "android": { "notification": { "channel_id": "inspections" } },
    "apns": { "payload": { "aps": { "sound": "default" } } }
  }
}`;

const post = {
    blocks: [
        { type: "p", text: "Push notifications look simple: the server sends a message, the phone shows it. In practice there are three app states, two platforms with different rules, permissions, token refreshes and taps that need to open the right screen. This Deep Dive walks through a complete setup with Firebase Cloud Messaging (FCM)." },

        { type: "h2", text: "How a notification travels" },
        { type: "figure", Diagram: PushFlowDiagram, caption: "Your backend sends to FCM, which delivers to Android directly and to iOS through APNs. What the app does depends on whether it's open." },

        { type: "h2", text: "Setup and permission" },
        { type: "p", text: "Register a background handler first, ask for permission, then send the device token to your backend:" },
        { type: "code", lang: "dart", code: setupDart },
        { type: "ul", items: [
            ["Android 13+", "needs the POST_NOTIFICATIONS runtime permission, which requestPermission handles."],
            ["iOS", "needs the Push Notifications capability, Background Modes → Remote notifications, and an APNs key uploaded to Firebase."],
            ["Ask at the right moment", "not on first launch. Ask when the user does something that benefits from notifications, like submitting an inspection."],
        ] },

        { type: "h2", text: "The three app states" },
        { type: "ul", items: [
            ["Foreground", "the app is open. The system doesn't show the notification, so onMessage fires and you decide what to show."],
            ["Background", "the app is in memory. The system shows the notification; tapping it fires onMessageOpenedApp."],
            ["Terminated", "the app isn't running. The system shows it; tapping it launches the app, and getInitialMessage returns it."],
        ] },

        { type: "h2", text: "Showing notifications in the foreground" },
        { type: "p", text: "Use flutter_local_notifications to show a notification while the app is open, on a named Android channel so users can control each type separately:" },
        { type: "code", lang: "dart", code: foregroundDart },

        { type: "h2", text: "Opening the right screen on tap" },
        { type: "p", text: "Put a route in the message's data, and send the user there whichever state the app was in. With go_router this is one line, and the auth redirect from Flutter in Production Part 5 still protects it:" },
        { type: "code", lang: "dart", code: tapDart },

        { type: "h2", text: "Sending from the backend" },
        { type: "p", text: "Send with the FCM HTTP v1 API, authenticated with a service account. Use notification for what the user sees, and data for what the app needs:" },
        { type: "code", lang: "json", code: payloadJson },
        { type: "p", text: "Data payloads are limited to 4KB. Send an ID and let the app fetch the details, rather than sending the whole record." },

        { type: "h2", text: "Things that go wrong" },
        { type: "ul", items: [
            ["Stale tokens", "tokens change on reinstall and restore. Listen to onTokenRefresh, and delete tokens your backend gets \"unregistered\" errors for."],
            ["Logged-out users", "delete the token on logout, or the next user of a shared device gets the previous user's notifications."],
            ["Battery savers", "some Android manufacturers delay or drop messages for apps in the background. Use high priority only for truly time-sensitive messages."],
            ["Testing", "test on real devices in all three states, on both platforms, before every release."],
        ] },
        { type: "p", text: "Next in Deep Dives: securing a Flutter app, from token storage and certificate pinning to what obfuscation can and can't protect." },
    ],
};

export default post;
