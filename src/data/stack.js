// The core stack, by engineering domain. `links` name the technologies each one works with directly.
export const layers = [
    { name: "Mobile", note: "What people hold in their hands", items: ["Flutter", "Dart", "BLoC", "Clean Architecture", "GoRouter"] },
    { name: "Backend", note: "Where the rules live", items: ["Node.js", "Django", "REST APIs"] },
    { name: "Data", note: "What has to stay correct", items: ["MongoDB", "PostgreSQL", "Firebase"] },
    { name: "Cloud and delivery", note: "How it runs and ships", items: ["AWS", "Lambda", "S3", "EventBridge", "Docker", "CI/CD"] },
    { name: "Monitoring", note: "How we know it works", items: ["Sentry", "SigNoz", "OpenTelemetry"] },
];

// post: the skill name used in the blog catalog, when it differs from the name shown here.
export const tech = {
    "Flutter": { use: "One codebase for Android and iOS, from device integrations to release.", links: ["Dart", "BLoC", "Clean Architecture", "GoRouter", "Firebase", "REST APIs", "Sentry", "CI/CD"], where: ["JK Mobility", "Tyre Pulse", "JK Connect"] },
    "Dart": { use: "App code, plugins and the typed models between them.", links: ["Flutter", "BLoC"], where: ["JK Mobility", "Tyre Pulse", "JK Connect"] },
    "BLoC": { use: "Predictable screen state. Cubit for direct flows, BLoC where events matter.", links: ["Flutter", "Clean Architecture", "REST APIs"], where: ["JK Mobility", "Tyre Pulse", "JK Connect"] },
    "Clean Architecture": { use: "Boundaries that let several people work on one app at once.", links: ["Flutter", "BLoC", "REST APIs"], where: ["JK Mobility", "Tyre Pulse"], label: "Clean Architecture" },
    "GoRouter": { use: "Navigation with session checks and deep links.", links: ["Flutter", "Firebase"], where: ["JK Mobility", "JK Connect"] },
    "Node.js": { use: "APIs, scheduled jobs and integrations with business systems.", links: ["REST APIs", "MongoDB", "Lambda", "Docker", "OpenTelemetry", "Sentry"], where: ["JK Mobility", "Tyre Pulse"] },
    "Django": { use: "Python services when the built-in admin and ORM save time.", links: ["REST APIs", "PostgreSQL", "Docker"], where: [] },
    "REST APIs": { use: "The contract between mobile, web and backend teams.", links: ["Node.js", "Django", "Flutter", "BLoC"], where: ["JK Mobility", "Tyre Pulse", "JK Connect"] },
    "MongoDB": { use: "Document models for inspections, vehicles and tyres.", links: ["Node.js", "Lambda"], where: ["JK Mobility", "Tyre Pulse"] },
    "PostgreSQL": { use: "Relational data with rules the database enforces.", links: ["Django"], where: [] },
    "Firebase": { use: "Notifications, remote configuration and analytics.", links: ["Flutter", "GoRouter"], where: ["JK Mobility", "JK Connect"] },
    "AWS": { use: "The platform under APIs, files and scheduled work.", links: ["Lambda", "S3", "EventBridge", "Docker", "CI/CD"], where: ["JK Mobility", "Tyre Pulse"] },
    "Lambda": { use: "Scheduled syncs and reports, split into producers and workers.", links: ["AWS", "EventBridge", "S3", "Node.js", "MongoDB"], where: ["JK Mobility"], post: "AWS Lambda" },
    "S3": { use: "Photos, documents and generated reports.", links: ["AWS", "Lambda"], where: ["JK Mobility", "Tyre Pulse"], post: "Amazon S3" },
    "EventBridge": { use: "Starts scheduled jobs without a server waiting for them.", links: ["AWS", "Lambda"], where: ["JK Mobility"], post: "AWS Lambda" },
    "Docker": { use: "The same image from a laptop to production.", links: ["Node.js", "Django", "AWS", "CI/CD"], where: ["Tyre Pulse"] },
    "CI/CD": { use: "Format, analysis, tests and builds before anyone reviews by hand.", links: ["Flutter", "Docker", "AWS"], where: ["JK Mobility"], post: "GitHub Actions" },
    "Sentry": { use: "Grouped errors with the release that introduced them.", links: ["Flutter", "Node.js"], where: ["JK Mobility", "Tyre Pulse", "JK Connect"] },
    "SigNoz": { use: "One place for traces, metrics and logs.", links: ["OpenTelemetry"], where: ["JK Mobility"], post: "OpenTelemetry" },
    "OpenTelemetry": { use: "Vendor-neutral tracing through the backend.", links: ["SigNoz", "Node.js"], where: ["JK Mobility"] },
};
