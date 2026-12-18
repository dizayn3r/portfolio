const post = {
    blocks: [
        { type: "p", text: "Vite is a build tool. Next.js is a full framework with a server. The real question is where your HTML should be created." },

        { type: "h2", text: "Where the HTML comes from" },
        { type: "table", head: ["Method", "HTML is made", "Good for"], rows: [
            ["Client rendering", "In the browser", "Dashboards behind a login"],
            ["Static generation", "At build time", "Blogs, docs, marketing pages"],
            ["Server rendering", "On each request", "Personal or fast-changing pages"],
            ["Incremental regeneration", "At build time, refreshed later", "Large catalogues"],
        ] },

        { type: "h2", text: "Vite: fast and simple" },
        { type: "p", text: "In development Vite serves your files as native modules, so it starts quickly whatever the size of the project. For production it creates an optimised static bundle that any web server can host." },
        { type: "p", text: "The most useful optimisation is loading rarely used code on demand:" },
        { type: "code", lang: "jsx", code: `import { lazy, Suspense } from "react";

const Reports = lazy(() => import("./Reports"));

export default function App({ showReports }) {
  return (
    <Suspense fallback={<p>Loading reports</p>}>
      {showReports && <Reports />}
    </Suspense>
  );
}` },
        { type: "p", text: "A dynamic import becomes a separate file. If the main bundle passes the warning size, look here first: charts, editors and long content are good candidates." },

        { type: "h2", text: "Next.js: components on the server" },
        { type: "p", text: "In the App Router, components run on the server by default. They can read data directly and send no JavaScript for themselves. Add \"use client\" only where you need state or events." },
        { type: "code", lang: "jsx", code: `// app/tasks/page.jsx: runs on the server
import { AddTask } from "./AddTask";
import { getTasks } from "@/lib/tasks";

export default async function TasksPage() {
  const tasks = await getTasks(); // no API route and no loading state needed
  return (
    <main>
      <AddTask />
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>
    </main>
  );
}` },
        { type: "flow", caption: "Only the client components add JavaScript to the page.", steps: [
            ["Request", "browser asks for a page"],
            ["Server components", "read the data"],
            ["HTML", "shown at once"],
            ["Client components", "become interactive"],
        ] },

        { type: "h2", text: "Mistakes to avoid" },
        { type: "ul", items: [
            ["\"use client\" at the top of everything", "you lose the benefit. Push it down to the small interactive parts."],
            ["Secrets in public variables", "anything starting with NEXT_PUBLIC_ or VITE_ is visible to every visitor."],
            ["Ignoring caching", "know which pages are cached and for how long, especially with personal data."],
        ] },

        { type: "h2", text: "How to choose" },
        { type: "ul", items: [
            ["Choose Vite", "for a dashboard, an internal tool, a widget, or a site with a separate backend."],
            ["Choose Next.js", "when search ranking, first load speed or server-side data matter, and you can run a Node server or a platform that supports it."],
            ["Stay with what works", "moving a working Vite dashboard to Next.js rarely repays the effort."],
        ] },
    ],
};

export default post;
