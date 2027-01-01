// Delivery lifecycle. `who` lists the groups involved in each stage.
export const groups = ["Stakeholders", "Engineers", "QA", "Operations"];

export const lifecycle = [
    { name: "Planning", lead: "Turn business requests into a sprint people can finish.", does: ["Agree on priorities with stakeholders", "Split work and assign it to engineers", "Name risks and dependencies early"], gate: "The team knows what done means", who: [0, 1] },
    { name: "Architecture", lead: "Decide the few things that are expensive to change.", does: ["Set module boundaries and API contracts", "Choose between options and write down why", "Try the riskiest part first"], gate: "Mobile and backend agree on the contract", who: [1, 3] },
    { name: "Development", lead: "Keep several projects moving without becoming the bottleneck.", does: ["Coordinate frontend and backend work", "Unblock people and handle escalations", "Write code where risk is highest"], gate: "The feature works on a shared build", who: [1] },
    { name: "Code review", lead: "Catch problems while they are cheap, and teach while doing it.", does: ["Check structure, naming and edge cases", "Explain the reason, not just the change", "Keep conventions the same across projects"], gate: "Checks pass and a reviewer approves", who: [1] },
    { name: "QA", lead: "Find out what we missed before the customer does.", does: ["Sort bugs by risk to the release", "Assign fixes and follow them to retest", "Decide what can wait"], gate: "No open bug blocks the release", who: [1, 2] },
    { name: "UAT", lead: "Let the people who asked for it confirm it.", does: ["Walk business users through the build", "Separate defects from new requests", "Get a clear yes or no"], gate: "Business users sign off", who: [0, 2] },
    { name: "Production", lead: "Make releasing feel ordinary.", does: ["Own the release checklist and timing", "Coordinate app, backend and configuration", "Have a way back before going forward"], gate: "The new version is live and healthy", who: [0, 1, 2, 3] },
    { name: "Monitoring", lead: "Stay responsible after the release.", does: ["Watch errors and slow requests", "Lead the response when something breaks", "Turn causes into planned work"], gate: "What we learned is in the next sprint", who: [1, 3] },
];

export const areas = ["Product features", "Architecture", "Production", "Team leadership", "Delivery across projects"];

// Titles, dates and results match the LinkedIn profile. `scope` holds the indexes of `areas` the role covered.
export const roles = [
    { title: "Technical Lead / Team Lead", company: "Applore Technologies, consultant to JK Tyre & Industries", period: "Jul 2025 to now", scope: [0, 1, 2, 3, 4], summary: "Responsible for people and outcomes as well as code: JK Mobility, Tyre Pulse, JK Growth and JK Connect, from planning to production.", did: ["Cut crash and session error rates from 60% to 5% in JK Mobility and Tyre Pulse, using Sentry", "Lead a cross-functional team of 6, including myself, on JK Mobility and Tyre Pulse: two-week sprints, code reviews, mentoring and releases", "Cut QA handoff from 2 days to half a day with Firebase App Distribution", "Lead delivery of JK Growth, a sales force app, and JK Connect, a dealer and customer app with 50K+ downloads", "Own the Flutter architecture, CI/CD pipelines and AWS deployments, with SigNoz for observability and Shorebird for over-the-air updates", "Build Node.js services, a Next.js admin dashboard, SAP data sync on AWS Lambda, serverless PDF reports and AI-based OCR"] },
    { title: "SDE 2, Flutter Developer", company: "Applore Technologies, consultant to JK Tyre & Industries", period: "Jun 2024 to Jun 2025", scope: [0, 1, 2], summary: "Built the JK Mobility and Tyre Pulse apps, and moved from building features to deciding how the apps are built.", did: ["JK Mobility: fleet management for tyre life cycles, inspections and defect analysis on mobile and web, used by 500+ users across 100+ fleets and 20,000 vehicles", "Built BLE and RFID tyre scanning in JK Mobility, which reads a tyre's tag and returns its stencil number so fitters can validate tyres quickly", "Improved JK Mobility performance by about 30% using Clean Architecture", "Tyre Pulse: tyre testing, planning and performance analysis"] },
    { title: "Software Developer / Team Lead", company: "POD IT Services", period: "Sep 2023 to Jun 2024", scope: [0, 2, 3], summary: "Full-stack work on client products, and leading the team.", did: ["Real-time video calling in React with WebRTC and Auth0, deployed to AWS S3 through a CI/CD pipeline", "One-to-one video calling in Flutter with WebRTC and Auth0", "Enigmatos fleet platform: moved the code from JavaScript to TypeScript and managed the Nginx server"] },
    { title: "Senior Software Engineer", company: "WOW FINSTACK", period: "Aug 2021 to Aug 2023", scope: [0, 2], summary: "Mobile products for temples and B2B commerce, from sign-in and payments to deployment.", did: ["My Temple and its admin app: devotee records, WooCommerce orders, 2C2P payments, English and Hindi", "Eatery Experts and Eatery Manager: B2B ordering between distributors and suppliers, with Auth0 sign-in", "Docker, CI/CD and cloud deployments"] },
    { title: "Junior Software Developer", company: "WOW FINSTACK", period: "Sep 2020 to Aug 2021", scope: [0], summary: "Learned to ship: mobile and web products for real customers.", did: ["Flutter and React features for client products"] },
];

export const credentials = [
    { name: "DevOps Engineer Masters Program", by: "Simplilearn", date: "Oct 2024", image: "/credentials/devops-masters.webp" },
    { name: "Docker Certified Associate training", by: "Simplilearn", date: "Oct 2024", image: "/credentials/docker.webp" },
    { name: "CompTIA Linux+ training", by: "Simplilearn", date: "Jul 2024", image: "/credentials/linux.webp" },
    { name: "DevOps Certification training", by: "Simplilearn", date: "Mar 2024", image: "/credentials/devops.webp" },
    { name: "B.Tech, Civil Engineering", by: "HI-TECH Institute of Engineering and Technology, Ghaziabad", date: "2012 to 2016" },
];
