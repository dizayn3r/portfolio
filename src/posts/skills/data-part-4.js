const post = {
    blocks: [
        { type: "p", text: "Redis keeps data in memory, so reads usually take well under a millisecond plus the network trip. Adding it is easy. Knowing when cached data is wrong is the hard part." },

        { type: "h2", text: "Cache-aside" },
        { type: "flow", caption: "The application controls the cache, and Redis holds only copies.", steps: [
            ["Request"],
            ["Redis", "found? return it"],
            ["Database", "not found: read here"],
            ["Redis", "store with an expiry"],
            ["Response"],
        ] },
        { type: "code", lang: "javascript", code: `export function createCache(redis) {
  const inFlight = new Map();

  return async function cached(key, ttlSeconds, load) {
    try {
      const hit = await redis.get(key);
      if (hit !== null) return JSON.parse(hit);
    } catch (error) {
      console.warn("Cache read failed", error.message); // carry on without it
    }

    // Many requests for the same missing key share one database query
    if (inFlight.has(key)) return inFlight.get(key);

    const promise = (async () => {
      const value = await load();
      try {
        const jitter = Math.floor(Math.random() * ttlSeconds * 0.1);
        await redis.set(key, JSON.stringify(value), "EX", ttlSeconds + jitter);
      } catch (error) {
        console.warn("Cache write failed", error.message);
      }
      return value;
    })().finally(() => inFlight.delete(key));

    inFlight.set(key, promise);
    return promise;
  };
}` },
        { type: "p", text: "Three details matter here:" },
        { type: "ul", items: [
            ["Redis can fail", "the app gets slower, but it doesn't break."],
            ["No stampede", "when a popular key expires, one request reloads it and the rest wait. This works per process; across many servers, use a short lock in Redis."],
            ["Random extra time", "keys created together don't all expire in the same second."],
        ] },

        { type: "h2", text: "Keeping it fresh" },
        { type: "table", head: ["Method", "Good for"], rows: [
            ["Short expiry only", "Data that may be a minute old"],
            ["Delete the key after each write", "Details of one record"],
            ["Version in the key, such as v3:user:42", "Changing the format during a deploy"],
        ] },
        { type: "p", text: "Delete the key after a write instead of updating it. Two writes at the same moment could leave the older value in the cache. Always set an expiry as well, so a missed delete heals itself." },

        { type: "h2", text: "Rate limiting" },
        { type: "code", lang: "javascript", code: `export async function isAllowed(redis, userId, limit, now = Date.now()) {
  const minute = Math.floor(now / 60_000);
  const key = "rate:" + userId + ":" + minute;
  const results = await redis.multi().incr(key).expire(key, 120).exec();
  const count = results[0][1];
  return count <= limit;
}` },
        { type: "p", text: "This simple version allows a short burst where two minutes meet. That's fine for most APIs." },

        { type: "h2", text: "What else Redis is good at" },
        { type: "ul", items: [
            ["Sessions", "shared by all servers, and they expire by themselves."],
            ["Leaderboards", "sorted sets keep scores in order."],
            ["Job queues", "through a library such as BullMQ."],
        ] },

        { type: "h2", text: "Running it safely" },
        { type: "ul", items: [
            ["Set a memory limit and an eviction policy", "otherwise writes fail when memory is full."],
            ["Avoid KEYS in production", "it blocks the server. Use SCAN."],
            ["Keep it off the internet", "private network, password and TLS."],
            ["Don't make it the only copy", "unless you've set up persistence and tested a restart."],
        ] },
    ],
};

export default post;
