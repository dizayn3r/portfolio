import { ArrowLeftRight, Binary, Blocks, CloudDownload, Component, CreditCard, FlaskConical, Layers, Nfc, ScanText, Share2, Webhook, Wrench } from "lucide-react";


// Logo files in public/skills, from Devicon (MIT) and Simple Icons (CC0). Each logo belongs to its owner.
const logos = {
    "Flutter": "flutter.svg", "Dart": "dart.svg", "React Native": "react.svg", "Jetpack Compose": "jetpackcompose.svg", "Kotlin": "kotlin.svg",
    "React.js": "react.svg", "JavaScript": "javascript.svg", "TypeScript": "typescript.svg", "Tailwind CSS": "tailwindcss.svg",
    "HTML5": "html5.svg", "CSS3": "css3.svg", "Bootstrap": "bootstrap.svg", "Framer Motion": "framer.svg", "Redux": "redux.svg", "Material UI": "materialui.svg",
    "Node.js": "nodejs.svg", "Express": "express.svg", "Python": "python.svg", "Django": "django.svg", "Flask": "flask.svg", "GraphQL": "graphql.svg",
    "Socket.IO": "socketio.svg", "Spring Boot": "spring.svg", "FastAPI": "fastapi.svg", "Auth0": "auth0.svg", "Keycloak": "keycloak.svg", "WebRTC": "webrtc.svg",
    "MongoDB": "mongodb.svg", "PostgreSQL": "postgresql.svg", "Firebase": "firebase.svg", "MySQL": "mysql.svg", "Supabase": "supabase.svg",
    "AWS": "amazonwebservices.svg", "Docker": "docker.svg", "Docker Swarm": "docker.svg", "Linux": "linux.webp", "Shell Scripting": "bash.svg",
    "GitHub Actions": "githubactions.svg", "Nginx": "nginx.svg", "Jenkins": "jenkins.svg", "Kubernetes": "kubernetes.svg", "Terraform": "terraform.svg", "Git": "git.svg",
    "VS Code": "vscode.svg", "Android Studio": "androidstudio.svg", "Postman": "postman.svg", "Figma": "figma.svg", "Jira": "jira.svg",
    "GitLab": "gitlab.svg",
    "Bluetooth LE": "bluetooth.svg", "Google Maps": "googlemaps.svg", "Next.js": "nextjs.svg", "Vite": "vitejs.svg", "Swagger": "swagger.svg",
    "Redis": "redis.svg", "Mongoose": "mongoose.svg", "BigQuery": "googlebigquery.svg", "Sentry": "sentry.svg", "OpenTelemetry": "opentelemetry.svg",
    "AWS Lambda": "amazonwebservices.svg", "Amazon SQS": "amazonwebservices.svg", "Amazon S3": "amazonwebservices.svg", "Claude Code": "claudecode.svg",
    "BitBucket": "bitbucket.svg",
};

// Skills without a logo of their own.
const icons = {
    "BLoC": Blocks, "Dio": ArrowLeftRight, "Provider": Share2, "REST APIs": Webhook, "Payment Gateways": CreditCard,
    "Clean Architecture": Layers, "Data Structures & Algorithms": Binary, "Design Systems": Component,
    "Shorebird": CloudDownload, "RFID": Nfc, "AI-based OCR": ScanText, "Flutter Testing": FlaskConical,
};

export function SkillIcon({ name, size = 22 }) {
    if (logos[name]) {
        return <img src={`/skills/${logos[name]}`} alt="" width={size} height={size} loading="lazy" className="object-contain" style={{ width: size, height: size }} />;
    }
    const Icon = icons[name] ?? Wrench;
    return <Icon size={size - 2} aria-hidden="true" className="text-gray-700" />;
}
