const post = {
    blocks: [
        { type: "p", text: "Both databases can carry most products for years. The skills that matter are the same in each: good constraints, the right indexes and short transactions." },

        { type: "h2", text: "Let the database protect the data" },
        { type: "code", lang: "sql", code: `CREATE TABLE accounts (
  id      BIGINT PRIMARY KEY,
  email   VARCHAR(255) NOT NULL UNIQUE,
  balance BIGINT NOT NULL DEFAULT 0 CHECK (balance >= 0)
);

CREATE TABLE orders (
  id         BIGINT PRIMARY KEY,
  account_id BIGINT NOT NULL REFERENCES accounts (id),
  status     VARCHAR(20) NOT NULL,
  total      BIGINT NOT NULL,
  created_at TIMESTAMP NOT NULL
);

CREATE INDEX orders_account_status_created
  ON orders (account_id, status, created_at);` },
        { type: "p", text: "Application checks can be skipped by a script or lost in a race. Constraints can't." },
        { type: "p", text: "In MySQL, write the foreign key as a separate FOREIGN KEY line. Older versions read the inline REFERENCES form and then ignore it without a warning." },

        { type: "h2", text: "Which queries can use that index?" },
        { type: "table", head: ["Query filters on", "Uses the index?"], rows: [
            ["account_id", "Yes"],
            ["account_id and status", "Yes"],
            ["account_id, status, sorted by created_at", "Yes, with no extra sort"],
            ["status only", "Not efficiently: the first column is missing"],
        ] },

        { type: "h2", text: "Read EXPLAIN" },
        { type: "p", text: "Put EXPLAIN in front of a slow query. In PostgreSQL, look for \"Seq Scan\" on a large table. In MySQL, look for type ALL. Both mean that the whole table is read. EXPLAIN ANALYZE also runs the query, so be careful with updates." },
        { type: "p", text: "Calling a function on a column, as in WHERE LOWER(email) = '...', stops a normal index from helping. Index the expression, or store the value in lower case." },

        { type: "h2", text: "Transfer money without losing any" },
        { type: "code", lang: "sql", code: `BEGIN;

UPDATE accounts SET balance = balance - 500
WHERE id = 1 AND balance >= 500;
-- If this changed 0 rows, ROLLBACK: there isn't enough money.

UPDATE accounts SET balance = balance + 500
WHERE id = 2;

COMMIT;` },
        { type: "p", text: "Checking and changing in one statement prevents a race. Reading the balance first and writing it later does not, because another request can get in between. If you must read first, lock the row with SELECT ... FOR UPDATE." },
        { type: "flow", caption: "Locking rows in a fixed order, such as by id, prevents most deadlocks.", steps: [
            ["BEGIN"],
            ["Lock rows", "always in the same order"],
            ["Change", "keep it short"],
            ["COMMIT", "locks released"],
        ] },

        { type: "h2", text: "Change big tables safely" },
        { type: "ol", items: [
            [null, "Add the new column as nullable, which is quick."],
            [null, "Release code that writes both the old and the new column."],
            [null, "Fill in old rows in small batches."],
            [null, "Release code that reads the new column."],
            [null, "Remove the old column in a later release."],
        ] },
        { type: "p", text: "In PostgreSQL, create indexes on busy tables with CREATE INDEX CONCURRENTLY, so that writes continue." },

        { type: "h2", text: "Where they differ" },
        { type: "table", head: ["Topic", "PostgreSQL", "MySQL (InnoDB)"], rows: [
            ["JSON", "jsonb with rich indexes", "JSON type, indexed through generated columns"],
            ["Changes to tables", "Can be rolled back", "Commit immediately"],
            ["Default isolation", "Read committed", "Repeatable read"],
            ["Text comparison", "Case-sensitive by default", "Usually case-insensitive"],
            ["Known for", "Extensions, complex queries", "Simplicity, wide hosting support"],
        ] },
    ],
};

export default post;
