// Flutter Deep Dives series, Part 2. Content only: the title, date and other details are in ./index.js.
import { PlatformChannelDiagram } from "./diagrams/flutterDeepDiveDiagrams";

const methodChannelDart = `const _channel = MethodChannel('app.example/battery');

Future<int?> batteryLevel() async {
  try {
    return await _channel.invokeMethod<int>('getBatteryLevel');
  } on PlatformException catch (e) {
    debugPrint('Battery level unavailable: \${e.message}');
    return null;
  }
}`;

const kotlin = `class MainActivity : FlutterActivity() {
    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)
        MethodChannel(flutterEngine.dartExecutor.binaryMessenger, "app.example/battery")
            .setMethodCallHandler { call, result ->
                when (call.method) {
                    "getBatteryLevel" -> {
                        val bm = getSystemService(BATTERY_SERVICE) as BatteryManager
                        result.success(bm.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY))
                    }
                    else -> result.notImplemented()
                }
            }
    }
}`;

const pigeonDef = `// pigeons/device_api.dart: the single source of truth for the API
import 'package:pigeon/pigeon.dart';

class DeviceInfo {
  DeviceInfo({required this.model, required this.osVersion, required this.batteryLevel});
  String model;
  String osVersion;
  int batteryLevel;
}

@HostApi()
abstract class DeviceApi {
  DeviceInfo getDeviceInfo();

  @async
  bool scanBarcode(); // async native work, like opening a scanner
}`;

const pigeonKotlin = `// Generated interface, implemented by hand. Types are checked on both sides.
class DeviceApiImpl(private val context: Context) : DeviceApi {
    override fun getDeviceInfo(): DeviceInfo {
        val bm = context.getSystemService(Context.BATTERY_SERVICE) as BatteryManager
        return DeviceInfo(
            model = Build.MODEL,
            osVersion = Build.VERSION.RELEASE,
            batteryLevel = bm.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY).toLong(),
        )
    }

    override fun scanBarcode(callback: (Result<Boolean>) -> Unit) {
        // start the scanner, then call callback(Result.success(true))
    }
}`;

const eventChannel = `const _events = EventChannel('app.example/connectivity');

Stream<bool> get isOnline => _events.receiveBroadcastStream().map((e) => e as bool);`;

const ffiDart = `// Call a C function directly, with no message passing.
final DynamicLibrary lib = Platform.isAndroid
    ? DynamicLibrary.open('libimage_tools.so')
    : DynamicLibrary.process();

final int Function(int, int) sharpness = lib
    .lookup<NativeFunction<Int32 Function(Int32, Int32)>>('estimate_sharpness')
    .asFunction();`;

const post = {
    blocks: [
        { type: "p", text: "Flutter covers most of what an app needs, but sooner or later you'll need something only the platform can do: a vendor's Bluetooth SDK, a hardware barcode scanner, a native payment flow, or an existing C library. This Deep Dive covers the three ways to cross from Dart into native code, and when to use each." },

        { type: "h2", text: "Three ways across" },
        { type: "figure", Diagram: PlatformChannelDiagram, caption: "Platform channels and Pigeon send messages to Kotlin and Swift. FFI calls C directly, with no messages at all." },
        { type: "ul", items: [
            ["Method channels", "send a method name and arguments to native code and get a result back. Quick to start, but untyped."],
            ["Pigeon", "generates typed method channel code for Dart, Kotlin and Swift from one definition. My default for anything non-trivial."],
            ["dart:ffi", "calls C functions directly and synchronously. For C, C++ or Rust libraries and heavy computation."],
        ] },
        { type: "p", text: "Before writing any of these, check pub.dev. For most common needs (camera, location, biometrics, Bluetooth) a well-maintained plugin already exists." },

        { type: "h2", text: "Method channels" },
        { type: "p", text: "The Dart side calls a method by name:" },
        { type: "code", lang: "dart", code: methodChannelDart },
        { type: "p", text: "The Android side listens on the same channel name:" },
        { type: "code", lang: "kotlin", code: kotlin },
        { type: "p", text: "It works, but everything is stringly typed. A typo in the method name, or a Long arriving where you expected an int, only fails at runtime." },

        { type: "h2", text: "Pigeon: typed channels" },
        { type: "p", text: "Pigeon fixes this. Describe the API once in Dart, and it generates matching code for every platform:" },
        { type: "code", lang: "dart", code: pigeonDef },
        { type: "p", text: "Then implement the generated interface on each platform:" },
        { type: "code", lang: "kotlin", code: pigeonKotlin },
        { type: "p", text: "Renaming a field now breaks the build on every side instead of silently breaking production. On the Dart side you call DeviceApi().getDeviceInfo() and get a real DeviceInfo object back." },

        { type: "h2", text: "Streams from native code" },
        { type: "p", text: "For continuous data (sensor readings, connectivity changes, scanner results), use an EventChannel, which turns native events into a Dart stream:" },
        { type: "code", lang: "dart", code: eventChannel },

        { type: "h2", text: "FFI for C libraries" },
        { type: "p", text: "When the native code is a C or Rust library, skip the platform layer and call it directly. ffigen can generate these bindings from a header file:" },
        { type: "code", lang: "dart", code: ffiDart },
        { type: "p", text: "FFI calls are synchronous, so run anything slow inside Isolate.run to keep the UI smooth." },

        { type: "h2", text: "Rules that save debugging time" },
        { type: "ul", items: [
            [null, "Channel calls are asynchronous. Never assume they finish before the next frame."],
            [null, "Handlers run on the platform's main thread. Move slow native work to a background thread, then reply."],
            [null, "Always handle notImplemented and PlatformException, because older app versions or other platforms may not support a method."],
            [null, "Wrap native calls in a Dart repository, so the rest of the app (and its tests) never touch channels directly."],
            [null, "Package reusable native code as a federated plugin, so each platform's code lives in its own package."],
        ] },
        { type: "p", text: "Next in Deep Dives: push notifications with Firebase Cloud Messaging, from the backend to a tap that opens the right screen." },
    ],
};

export default post;
