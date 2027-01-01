const post = {
    blocks: [
        { type: "p", text: "A crash found an hour after release normally means a new build, a store review and days of waiting for users to update. Shorebird lets you patch the Dart code of an installed Flutter app directly." },

        { type: "h2", text: "What a patch can change" },
        { type: "table", head: ["Change", "Patch or new release"], rows: [
            ["Dart code and bug fixes", "Patch"],
            ["Widgets, layout and text in Dart", "Patch"],
            ["Kotlin, Swift or a native plugin", "New release"],
            ["Assets such as images and fonts", "New release"],
            ["Flutter version upgrade", "New release"],
        ] },

        { type: "h2", text: "Release, then patch" },
        { type: "p", text: "A patch always belongs to one exact release. Create the release with Shorebird first, and publish that build to the store." },
        { type: "code", lang: "bash", code: `# 1. Build a release and upload the artifact to the Play Store
shorebird release android

# 2. Later: fix the bug on a branch cut from that release, then patch it
shorebird patch android --release-version=2.4.0+118` },
        { type: "flow", caption: "By default a patch downloads on one launch and applies on the next.", steps: [
            ["Release", "build goes to the store"],
            ["Bug found", "in production"],
            ["Patch", "built for that release"],
            ["App start", "downloads in background"],
            ["Next start", "runs the fix"],
        ] },

        { type: "h2", text: "Keep patches safe" },
        { type: "ul", items: [
            ["Tag every release in Git", "you must build a patch from the release's code, not from main."],
            ["Patch only the fix", "no refactors, and no features that missed the release."],
            ["Test the patched build", "preview it on a real device before you promote it."],
            ["Roll out in stages", "start with a test track, watch the crash rate, then go wider."],
            ["Report the patch number", "add it to your Sentry or Crashlytics tags, so you know which code crashed."],
        ] },
        { type: "code", lang: "dart", code: `final updater = ShorebirdUpdater();

Future<void> tagCrashReports() async {
  final patch = await updater.readCurrentPatch();
  await Sentry.configureScope(
    (scope) => scope.setTag('shorebird_patch', '\${patch?.number ?? 0}'),
  );
}` },

        { type: "h2", text: "Respect the store rules" },
        { type: "p", text: "Apple and Google both allow updates to interpreted or downloaded code within limits. The update must not change the app's main purpose or get around review. Bug fixes are fine; a different app delivered by patch is not. Read the current store policies before you rely on this." },

        { type: "h2", text: "When not to use it" },
        { type: "p", text: "If the fix needs native code, or the bug corrupts data as soon as the app starts, a patch may arrive too late. Keep a staged store rollout and a remote kill switch for risky features as well." },
    ],
};

export default post;
