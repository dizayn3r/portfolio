// Flutter Deep Dives series, Part 4. Content only: the title, date and other details are in ./index.js.
import { SecurityLayersDiagram } from "./diagrams/flutterDeepDiveDiagrams";

const secureStorageDart = `const _storage = FlutterSecureStorage(
  aOptions: AndroidOptions(encryptedSharedPreferences: true),
  iOptions: IOSOptions(accessibility: KeychainAccessibility.first_unlock_this_device),
);

Future<void> saveTokens(String access, String refresh) async {
  await _storage.write(key: 'access_token', value: access);
  await _storage.write(key: 'refresh_token', value: refresh);
}

Future<void> clearSession() => _storage.deleteAll();`;

const pinningDart = `// Accept only certificates whose public key matches one we ship with the app.
const _pinnedSha256 = {
  'b5F1nqDc1Wnh2dRHHbd0pR3f2u6cNE3Hn8YmVqjKbkQ=', // current key
  'Qf7HY3pA7u1m4tDwYx6sNyZ6t0aJjYk2r5O3b8e1v9c=', // backup key for rotation
};

Dio createPinnedDio(String baseUrl) {
  final dio = Dio(BaseOptions(baseUrl: baseUrl));
  dio.httpClientAdapter = IOHttpClientAdapter(
    createHttpClient: () => HttpClient()..badCertificateCallback = (_, __, ___) => false,
    validateCertificate: (cert, host, port) {
      if (cert == null) return false;
      return _pinnedSha256.contains(spkiSha256Base64(cert)); // helper hashes the public key
    },
  );
  return dio;
}`;

const biometricDart = `final auth = LocalAuthentication();

Future<bool> unlockWithBiometrics() async {
  if (!await auth.canCheckBiometrics) return false;
  return auth.authenticate(
    localizedReason: 'Unlock to view inspection reports',
    options: const AuthenticationOptions(biometricOnly: true, stickyAuth: true),
  );
}`;

const screenshotKotlin = `// MainActivity.kt: hide sensitive screens from screenshots and the app switcher
window.setFlags(WindowManager.LayoutParams.FLAG_SECURE, WindowManager.LayoutParams.FLAG_SECURE)`;

const buildCmd = `flutter build appbundle --release --obfuscate --split-debug-info=build/symbols`;

const post = {
    blocks: [
        { type: "p", text: "A mobile app runs on a device you don't control. Anyone can decompile it, inspect its traffic or run it on a rooted phone. Security is about making attacks expensive, keeping user data safe if a phone is lost, and never trusting the app with anything the server should decide." },

        { type: "h2", text: "Layers of defence" },
        { type: "figure", Diagram: SecurityLayersDiagram, caption: "Each layer makes attacks harder, but the backend is the only real security boundary." },
        { type: "p", text: "The most important rule comes first: the app is not a security boundary. Every permission check, price calculation and validation must also happen on the server. Everything below makes attacks harder; none of it makes them impossible." },

        { type: "h2", text: "Store secrets in secure storage" },
        { type: "p", text: "shared_preferences is a plain file. Anyone with a backup or a rooted phone can read it. Store tokens in the iOS Keychain and Android Keystore through flutter_secure_storage:" },
        { type: "code", lang: "dart", code: secureStorageDart },
        { type: "ul", items: [
            [null, "Keep access tokens short-lived and refresh them (see Flutter in Production Part 3)."],
            [null, "Clear storage on logout, and on iOS on first launch after a reinstall, since Keychain items survive uninstalls."],
            [null, "Encrypt local databases that hold personal data, for example with SQLCipher."],
        ] },

        { type: "h2", text: "Protect traffic" },
        { type: "p", text: "Use HTTPS everywhere; both platforms block plain HTTP by default, so keep it that way. For apps that handle sensitive data, certificate pinning stops attackers who install their own certificate on a device from reading traffic:" },
        { type: "code", lang: "dart", code: pinningDart },
        { type: "p", text: "Pin the public key, not the certificate, and always ship a backup pin. If your only pinned key is rotated, every installed app stops working until users update." },

        { type: "h2", text: "No secrets in the app" },
        { type: "p", text: "Anything compiled into the app can be extracted, including values passed with --dart-define and API keys in code. Obfuscation makes the code harder to read, but it doesn't hide strings:" },
        { type: "code", lang: "bash", code: buildCmd },
        { type: "p", text: "Keep real secrets (payment keys, admin API keys, third-party credentials) on your server, and have the app call your backend instead. Keys that must be in the app, like a maps key, should be restricted to your app's package name and signing certificate in the provider's console." },

        { type: "h2", text: "Biometric unlock" },
        { type: "p", text: "For sensitive screens, ask for a fingerprint or face before showing data:" },
        { type: "code", lang: "dart", code: biometricDart },
        { type: "p", text: "Biometrics only prove the person holding the phone can unlock it. Use them to unlock a token that's already stored securely, not as your login." },

        { type: "h2", text: "Hide sensitive screens" },
        { type: "code", lang: "kotlin", code: screenshotKotlin },
        { type: "p", text: "On iOS, cover the window with a blank view when the app moves to the background, so sensitive data doesn't appear in the app switcher." },

        { type: "h2", text: "Rooted and jailbroken devices" },
        { type: "p", text: "Packages like freeRASP detect rooted devices, debuggers and tampered builds. Use the signal to warn, limit features or flag the session to your backend, but don't rely on it alone; determined attackers can bypass any client-side check. On Android, the Play Integrity API lets your server verify that requests come from your genuine app." },

        { type: "h2", text: "Checklist" },
        { type: "ul", items: [
            [null, "Server validates everything; the app is never trusted."],
            [null, "Tokens in secure storage, short-lived, cleared on logout."],
            [null, "HTTPS only, with public-key pinning and a backup pin for sensitive apps."],
            [null, "No secrets in the binary; restricted keys for anything that must ship."],
            [null, "Release builds obfuscated, with logging of personal data removed."],
            [null, "Dependencies kept up to date, and checked for known vulnerabilities."],
        ] },
        { type: "p", text: "Next in Deep Dives: making the app work for everyone, with localization and accessibility." },
    ],
};

export default post;
