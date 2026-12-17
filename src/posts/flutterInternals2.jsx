// Flutter Under the Hood series, Part 2. Content only: the title, date and other details are in ./index.js.
import { EventLoopDiagram } from "./diagrams/flutterInternalsDiagrams";

const orderDart = `void main() {
  print('1 sync');
  Future(() => print('4 event queue'));
  scheduleMicrotask(() => print('3 microtask'));
  Future.value().then((_) => print('3b microtask (then on a completed future)'));
  print('2 sync');
}
// Output: 1 sync, 2 sync, 3 microtask, 3b microtask..., 4 event queue`;

const awaitDart = `// await does NOT move work to another thread.
Future<List<Inspection>> parseReport(String json) async {
  // This decode still runs on the UI isolate and blocks frames while it runs.
  final data = jsonDecode(json) as List;
  return data.map((e) => Inspection.fromJson(e)).toList();
}`;

const isolateDart = `// Move CPU-heavy work to a separate isolate. Isolate.run spawns one,
// runs the function, returns the result and shuts the isolate down.
Future<List<Inspection>> parseReport(String json) {
  return Isolate.run(() {
    final data = jsonDecode(json) as List;
    return data.map((e) => Inspection.fromJson(e as Map<String, dynamic>)).toList();
  });
}`;

const streamDart = `// A single-subscription stream: one listener, data is buffered until it listens.
Stream<int> countdown(int from) async* {
  for (var i = from; i >= 0; i--) {
    await Future.delayed(const Duration(seconds: 1));
    yield i;
  }
}

// A broadcast stream: many listeners, events are dropped if nobody is listening.
final controller = StreamController<ConnectivityStatus>.broadcast();

// Always cancel subscriptions you create by hand.
late final StreamSubscription<ConnectivityStatus> _sub =
    controller.stream.listen(_onStatus);

@override
void dispose() {
  _sub.cancel();
  super.dispose();
}`;

const longLivedDart = `// A long-lived worker isolate that keeps its state between messages.
Future<SendPort> startImageWorker() async {
  final ready = ReceivePort();
  await Isolate.spawn(_worker, ready.sendPort);
  return await ready.first as SendPort;
}

void _worker(SendPort replyTo) {
  final inbox = ReceivePort();
  replyTo.send(inbox.sendPort);
  inbox.listen((message) {
    final (Uint8List bytes, SendPort reply) = message as (Uint8List, SendPort);
    reply.send(compressForUpload(bytes)); // heavy work, off the UI isolate
  });
}`;

const post = {
    blocks: [
        { type: "p", text: "Dart runs your app on a single thread, yet apps feel concurrent: network calls, timers and animations all seem to happen at once. Understanding how that works (and where it stops working) explains most jank and most async bugs." },

        { type: "h2", text: "One isolate, one event loop" },
        { type: "figure", Diagram: EventLoopDiagram, caption: "After synchronous code finishes, Dart empties the microtask queue completely, then takes one event from the event queue, and repeats." },
        { type: "p", text: "Your app's UI runs in the main isolate: one thread with its own memory and an event loop. The loop has two queues. The microtask queue holds short follow-ups, like completing a future. The event queue holds everything from outside: taps, timers, I/O results and frame callbacks. Microtasks always run first, which is why this prints in a perhaps surprising order:" },
        { type: "code", lang: "dart", code: orderDart },

        { type: "h2", text: "await isn't a background thread" },
        { type: "p", text: "async and await let the isolate do other work while waiting for something outside Dart, like a network response. But code you write still runs on the same thread:" },
        { type: "code", lang: "dart", code: awaitDart },
        { type: "p", text: "Decoding a 5MB report this way blocks the event loop for hundreds of milliseconds. No frames are drawn, and the app freezes. Waiting is free; computing is not." },

        { type: "h2", text: "Isolates for heavy work" },
        { type: "p", text: "An isolate is a separate Dart thread with its own memory. Isolates don't share objects; they send messages. For one-off work, Isolate.run is all you need:" },
        { type: "code", lang: "dart", code: isolateDart },
        { type: "p", text: "Good candidates are large JSON parsing, image processing, encryption, and searching or sorting big lists. For small amounts of work, the cost of copying data between isolates can outweigh the benefit, so measure first." },
        { type: "p", text: "For repeated work, keep one isolate alive and send it messages, rather than spawning a new one each time:" },
        { type: "code", lang: "dart", code: longLivedDart },

        { type: "h2", text: "Streams" },
        { type: "p", text: "A Future delivers one value; a Stream delivers many over time. Know which kind you have:" },
        { type: "code", lang: "dart", code: streamDart },
        { type: "ul", items: [
            ["Single-subscription", "for sequences that must not be missed, like a file read or an HTTP response body."],
            ["Broadcast", "for events many parts of the app care about, like connectivity or auth state."],
            ["Cancel", "every subscription you create by hand. A forgotten listener keeps the widget's state alive after it's gone."],
        ] },

        { type: "h2", text: "Rules of thumb" },
        { type: "ul", items: [
            [null, "Never do more than a few milliseconds of synchronous work on the UI isolate."],
            [null, "Check mounted after an await before using context; the widget may be gone by then."],
            [null, "Don't fire-and-forget futures you care about. Unhandled errors in them are easy to miss; await them or attach handlers."],
            [null, "Use the DevTools CPU profiler (Flutter in Production Part 7) to find what's actually blocking frames."],
        ] },
        { type: "p", text: "Next: Dart 3's records, patterns and sealed classes, and how they make app code safer." },
    ],
};

export default post;
