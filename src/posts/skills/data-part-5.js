const post = {
    blocks: [
        { type: "p", text: "Your production database answers \"show me this order\". BigQuery answers \"how did orders change over two years\". It can scan billions of rows in seconds, and by default you pay for the data each query reads." },

        { type: "h2", text: "It reads columns, not rows" },
        { type: "p", text: "BigQuery stores each column separately. The cost depends on which columns you select and how many partitions you touch, not on how many rows come back." },
        { type: "table", head: ["Query", "Effect on cost"], rows: [
            ["SELECT * ... LIMIT 10", "Usually reads every column in full. LIMIT doesn't help"],
            ["SELECT two columns", "Reads only those two"],
            ["Filter on the partition column", "Skips the other partitions"],
        ] },

        { type: "h2", text: "Partition and cluster" },
        { type: "code", lang: "sql", code: `CREATE TABLE analytics.orders (
  order_id   STRING,
  customer   STRING,
  total      NUMERIC,
  created_at TIMESTAMP
)
PARTITION BY DATE(created_at)
CLUSTER BY customer
OPTIONS (require_partition_filter = TRUE);` },
        { type: "p", text: "Partitions split the table by day, and clustering sorts the data inside each day. The last option rejects queries without a date filter, which stops the most common expensive mistake." },
        { type: "flow", caption: "Dashboards should read summaries, not raw events.", steps: [
            ["App events", "Firebase Analytics"],
            ["Daily export", "one table per day"],
            ["Scheduled query", "small summary table"],
            ["Dashboard", "reads the summary"],
        ] },

        { type: "h2", text: "Query Firebase events" },
        { type: "p", text: "With the export turned on, Analytics creates one table per day, and each event holds a nested list of parameters. UNNEST opens that list:" },
        { type: "code", lang: "sql", code: `SELECT
  event_date,
  (SELECT value.string_value
   FROM UNNEST(event_params)
   WHERE key = 'firebase_screen') AS screen,
  COUNT(DISTINCT user_pseudo_id) AS users
FROM \`my-project.analytics_123456.events_*\`
WHERE _TABLE_SUFFIX BETWEEN '20261201' AND '20261207'
  AND event_name = 'screen_view'
GROUP BY event_date, screen
ORDER BY event_date, users DESC;` },
        { type: "p", text: "The _TABLE_SUFFIX filter is what limits the cost. Without it, the query reads every day since the export began." },

        { type: "h2", text: "Keep the bill small" },
        { type: "ul", items: [
            ["Look at the estimate", "the editor shows how much a query will read before you run it."],
            ["Set a maximum", "limit the bytes billed per query and per user."],
            ["Build summary tables", "run a scheduled query once a day, and let a hundred dashboard views read the small result."],
            ["Expire old raw data", "set a partition expiry if nobody needs events from years ago."],
        ] },

        { type: "h2", text: "What BigQuery is not for" },
        { type: "ul", items: [
            ["App screens that load one record", "latency is seconds, not milliseconds."],
            ["Frequent single-row updates", "load data in batches or through the streaming API."],
            ["Small data", "a few million rows work well in PostgreSQL."],
        ] },
    ],
};

export default post;
