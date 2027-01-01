// Flutter in Production series, Part 8. Content only: the title, date and other details are in ./index.js.
import { ReleasePipelineDiagram } from "./diagrams/flutterDiagrams";

const workflowYaml = `# .github/workflows/ci.yml
name: CI
on:
  pull_request:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: subosito/flutter-action@v2
        with:
          channel: stable
          cache: true
      - run: flutter pub get
      - run: dart format --set-exit-if-changed .
      - run: flutter analyze
      - run: flutter test --coverage

  android:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: subosito/flutter-action@v2
        with: { channel: stable, cache: true }
      - name: Restore signing key
        run: echo "\${{ secrets.ANDROID_KEYSTORE_BASE64 }}" | base64 -d > android/app/upload.jks
      - name: Build app bundle
        run: |
          flutter build appbundle --flavor prod -t lib/main_prod.dart \\
            --build-number=\${{ github.run_number }} \\
            --obfuscate --split-debug-info=build/symbols
        env:
          KEYSTORE_PASSWORD: \${{ secrets.KEYSTORE_PASSWORD }}
          KEY_PASSWORD: \${{ secrets.KEY_PASSWORD }}
      - name: Upload to Play internal testing
        uses: r0adkll/upload-google-play@v1
        with:
          serviceAccountJsonPlainText: \${{ secrets.PLAY_SERVICE_ACCOUNT_JSON }}
          packageName: com.example.app
          releaseFiles: build/app/outputs/bundle/prodRelease/app-prod-release.aab
          track: internal`;

const gradle = `// android/app/build.gradle.kts
android {
    flavorDimensions += "env"
    productFlavors {
        create("dev")  { dimension = "env"; applicationIdSuffix = ".dev"; resValue("string", "app_name", "App Dev") }
        create("prod") { dimension = "env"; resValue("string", "app_name", "App") }
    }
    signingConfigs {
        create("release") {
            storeFile = file("upload.jks")
            storePassword = System.getenv("KEYSTORE_PASSWORD")
            keyAlias = "upload"
            keyPassword = System.getenv("KEY_PASSWORD")
        }
    }
    buildTypes {
        getByName("release") { signingConfig = signingConfigs.getByName("release") }
    }
}`;

const fastfile = `# ios/fastlane/Fastfile
lane :beta do
  setup_ci
  match(type: "appstore", readonly: true)          # signing certs from a private repo
  increment_build_number(build_number: ENV["BUILD_NUMBER"])
  build_app(scheme: "prod", export_method: "app-store")
  upload_to_testflight(skip_waiting_for_build_processing: true)
end`;

const post = {
    blocks: [
        { type: "p", text: "A release that depends on one person's laptop is a release waiting to go wrong: the wrong flavor, an unsigned build, a forgotten version bump. This final part automates the path from a merged pull request to users' phones, so releasing becomes boring and repeatable." },

        { type: "h2", text: "The pipeline" },
        { type: "figure", Diagram: ReleasePipelineDiagram, caption: "Every pull request is checked. Every merge to main is built, signed and sent to testers. Production is a promotion, not a rebuild." },

        { type: "h2", text: "Checks on every pull request" },
        { type: "p", text: "Formatting, static analysis and tests run on every pull request, and a failure blocks the merge. These are fast and catch most problems before a human reviewer spends time on them." },
        { type: "code", lang: "yaml", code: workflowYaml },
        { type: "p", text: "The build number comes from the CI run number, so it always increases and nobody has to remember to bump it." },

        { type: "h2", text: "Flavors and signing on Android" },
        { type: "p", text: "Flavors let dev and prod builds sit side by side on one phone, with different names and API URLs (set up in Part 1). Signing details come from environment variables, never from files in the repo:" },
        { type: "code", lang: "kotlin", code: gradle },
        { type: "p", text: "Use Play App Signing: Google holds the real app signing key, and you only upload with an upload key. If the upload key leaks, it can be reset. If you lose a self-managed signing key, you can never update the app again." },

        { type: "h2", text: "iOS with Fastlane" },
        { type: "p", text: "iOS signing is the hardest part of mobile CI. Fastlane match stores certificates and profiles in a private, encrypted repository, so every machine signs the same way:" },
        { type: "code", lang: "ruby", code: fastfile },
        { type: "p", text: "iOS builds need a macOS runner. GitHub's macOS runners work, and Codemagic or Bitrise are good alternatives with Flutter-specific setup." },

        { type: "h2", text: "Secrets" },
        { type: "ul", items: [
            [null, "Keystores, passwords and service-account keys live in CI secrets, never in git."],
            [null, "Use a Play Console service account with only the permissions it needs to upload."],
            [null, "Anything compiled into the app, like an API key passed with --dart-define, can be extracted from the binary. Keep real secrets on your server."],
        ] },

        { type: "h2", text: "Rolling out safely" },
        { type: "ol", items: [
            ["Internal testing", "every merge to main goes to the team within minutes."],
            ["Closed testing or TestFlight", "a release candidate goes to a wider group of testers or pilot users."],
            ["Staged rollout", "production starts at 5–10% of users and grows over a few days."],
            ["Watch and halt", "if crash rates rise, halt the rollout. Only a small share of users is affected."],
        ] },

        { type: "h2", text: "Monitoring after release" },
        { type: "p", text: "Ship with Firebase Crashlytics or Sentry, and upload the debug symbols from --split-debug-info so obfuscated stack traces are readable. Track crash-free users per version, and set an alert when it drops." },
        { type: "p", text: "For urgent fixes, Shorebird can push Dart code updates without a store release. Use it for hotfixes, not to skip review." },

        { type: "h2", text: "Release checklist" },
        { type: "ul", items: [
            [null, "All checks green on main."],
            [null, "Version name updated and release notes written."],
            [null, "Tested on a low-end Android device and the oldest supported iOS version."],
            [null, "Deep links, push notifications and in-app purchases checked on the release build."],
            [null, "Staged rollout started, with crash alerts on."],
        ] },

        { type: "h2", text: "Wrapping up the series" },
        { type: "p", text: "Across eight parts we went from folder structure through state management, networking, offline support, navigation, testing and performance to automated releases. None of these ideas is complicated on its own. The difference in production comes from applying all of them consistently, from the first commit." },
        { type: "p", text: "Want to go further? The follow-up series, Flutter Deep Dives, covers animation, native code, push notifications, security, localization and accessibility, and adaptive layouts.", link: { href: "#/blog/flutter-deep-dive-1", label: "Start with Deep Dives Part 1: Animations" } },
        { type: "p", text: "Thanks for reading. If your team ships Flutter apps, I'd love to hear what's worked for you." },
    ],
};

export default post;
