const post = {
    blocks: [
        { type: "p", text: "Both give a small team a database, login, file storage and live updates in a day. The biggest difference is the database underneath, and that decides how the project feels a year later." },

        { type: "h2", text: "The main difference" },
        { type: "table", head: ["", "Firebase", "Supabase"], rows: [
            ["Database", "Firestore, a document store", "PostgreSQL"],
            ["Joins and reports", "Copy data or use another tool", "Plain SQL"],
            ["Offline support on mobile", "Built in", "You add it"],
            ["Access rules", "Security Rules", "Row level security"],
            ["Cost grows with", "Reads, writes and storage", "Database size, traffic and users"],
            ["Leaving later", "Rewrite queries and rules", "Move a standard PostgreSQL database"],
        ] },

        { type: "h2", text: "Security is in the database" },
        { type: "p", text: "Apps talk to the database directly, so the key in your app is public. The rules are the only protection." },
        { type: "p", text: "Firebase Security Rules:" },
        { type: "code", lang: "text", code: `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /tasks/{taskId} {
      function ownsCurrent() {
        return request.auth != null && resource.data.ownerId == request.auth.uid;
      }
      function ownsNew() {
        return request.auth != null && request.resource.data.ownerId == request.auth.uid;
      }
      allow read, delete: if ownsCurrent();
      allow create: if ownsNew();
      allow update: if ownsCurrent() && ownsNew();
    }
  }
}` },
        { type: "p", text: "An update checks both versions: the document as it is now, and as it would be afterwards. Checking only the first would let an owner assign a task to someone else." },
        { type: "p", text: "The same idea as row level security in Supabase:" },
        { type: "code", lang: "sql", code: `alter table tasks enable row level security;

create policy "Owners manage their tasks"
on tasks
for all
to authenticated
using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);` },
        { type: "p", text: "using decides which rows you can see or change. with check decides what a row may look like afterwards." },
        { type: "flow", caption: "There is no server in between to catch a missing rule.", steps: [
            ["App", "public key and user token"],
            ["Database rules", "who is this, is it theirs"],
            ["Rows", "only allowed ones"],
        ] },

        { type: "h2", text: "The mistakes that make the news" },
        { type: "ul", items: [
            ["Test mode left on", "rules that allow everyone for 30 days, then forever."],
            ["Row level security not enabled", "anyone with the public key can read the table."],
            ["The service key in the app", "it skips every rule. Keep it on servers only."],
            ["Only checking for login", "any user can then read every other user's data."],
        ] },

        { type: "h2", text: "Keep Firestore costs under control" },
        { type: "ul", items: [
            ["You pay per document read", "a list of 1,000 items costs 1,000 reads each time."],
            ["Page your lists", "and detach listeners when a screen closes."],
            ["Store counters", "don't read a whole collection to count it."],
        ] },

        { type: "h2", text: "How to choose" },
        { type: "ul", items: [
            ["Firebase", "mobile apps that must work offline, and simple data shapes. Messaging, crash reports and analytics come along with it."],
            ["Supabase", "data with relations, reports, or a team that knows SQL."],
            ["Both", "Firebase Cloud Messaging for push, with Supabase as the database, is a normal combination."],
        ] },
    ],
};

export default post;
