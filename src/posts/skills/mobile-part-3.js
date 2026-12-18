const post = {
    blocks: [
        { type: "p", text: "Hardware work is different from API work. Devices go out of range, batteries die, and permissions differ between Android versions. The happy path takes an afternoon; the rest of the time goes into everything that can fail." },

        { type: "h2", text: "BLE in one minute" },
        { type: "p", text: "A BLE device exposes services. Each service holds characteristics, which are small values you can read, write or subscribe to. A tyre pressure gauge, for example, might expose one service with a pressure characteristic that notifies you on every new reading." },
        { type: "flow", caption: "Every BLE session follows the same five steps.", steps: [
            ["Scan", "filter by service"],
            ["Connect", "with a timeout"],
            ["Discover services", "find the characteristic"],
            ["Subscribe", "notifications on"],
            ["Readings", "decode the bytes"],
        ] },

        { type: "h2", text: "Connecting with flutter_blue_plus" },
        { type: "code", lang: "dart", code: `Stream<double> pressureReadings(
  BluetoothDevice device,
  Guid serviceId,
  Guid characteristicId,
) async* {
  final services = await device.discoverServices();
  final characteristic = services
      .firstWhere((s) => s.uuid == serviceId)
      .characteristics
      .firstWhere((c) => c.uuid == characteristicId);

  await characteristic.setNotifyValue(true);
  yield* characteristic.onValueReceived.map(decodePressure);
}

/// Little-endian 16-bit value in tenths of a PSI. Check your device's manual.
double decodePressure(List<int> bytes) {
  if (bytes.length < 2) {
    throw const FormatException('Expected 2 bytes');
  }
  return (bytes[0] | (bytes[1] << 8)) / 10;
}` },
        { type: "p", text: "Keep decoding in a plain function like decodePressure. It is the part most likely to be wrong, and you can unit test it without any hardware." },

        { type: "h2", text: "Permissions" },
        { type: "table", head: ["Platform", "What you need"], rows: [
            ["Android 12 and later", "BLUETOOTH_SCAN and BLUETOOTH_CONNECT at runtime"],
            ["Android 11 and earlier", "Location permission, and location switched on"],
            ["iOS", "NSBluetoothAlwaysUsageDescription in Info.plist"],
        ] },

        { type: "h2", text: "Staying connected" },
        { type: "ul", items: [
            ["Treat disconnects as normal", "listen to the connection state and reconnect with a growing delay."],
            ["Stop scanning before connecting", "many phones fail to do both reliably at once."],
            ["Queue your operations", "send one read or write at a time, because overlapping calls fail on Android."],
            ["Show the state", "searching, connecting, connected and lost should all look different to the user."],
        ] },

        { type: "h2", text: "Where RFID differs" },
        { type: "p", text: "RFID tags have no battery or connection. A reader powers them with radio waves and gets back an ID, often from many tags at once. Handheld readers usually come with a vendor Android SDK, so in Flutter you wrap it in a platform channel and expose a stream of tag IDs." },
        { type: "ul", items: [
            ["Expect duplicates", "the same tag is reported many times a second. Keep a set of the IDs already seen."],
            ["Use signal strength", "when several tags answer, the strongest is usually the one the user is pointing at."],
            ["Make power adjustable", "high power reads further, but also picks up the tags on the next shelf."],
            ["Pair the ID with your own data", "a tag ID means nothing until your backend links it to an item."],
        ] },

        { type: "h2", text: "Testing without the device" },
        { type: "p", text: "Put the hardware behind an interface with a fake version that replays recorded readings. The whole team can then build and test screens without fighting over the one physical device." },
    ],
};

export default post;
