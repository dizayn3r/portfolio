const post = {
    blocks: [
        { type: "p", text: "If users tell you about problems first, your monitoring has failed. Two tools cover most needs: Sentry tells you what broke and for whom, and OpenTelemetry shows where the time went." },

        { type: "h2", text: "Four signals, four questions" },
        { type: "table", head: ["Signal", "Question it answers"], rows: [
            ["Errors", "What broke, on which version, for how many people?"],
            ["Metrics", "Is something wrong right now?"],
            ["Traces", "Where in the system is it slow or failing?"],
            ["Logs", "What exactly happened?"],
        ] },

        { type: "h2", text: "Sentry without the noise" },
        { type: "code", lang: "javascript", code: `import * as Sentry from "@sentry/node";

export function scrubEvent(event) {
  if (event.request) {
    delete event.request.cookies;
    if (event.request.headers) delete event.request.headers.authorization;
  }
  if (event.user) event.user = { id: event.user.id }; // no email or IP address
  return event;
}

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.APP_ENV,
  release: process.env.GIT_SHA,
  tracesSampleRate: 0.1,
  beforeSend: scrubEvent,
});` },
        { type: "ul", items: [
            ["Set the release", "so you can see which deploy introduced an error."],
            ["Upload source maps or debug symbols", "otherwise the stack traces can't be read."],
            ["Don't report expected errors", "wrong passwords and lost connections hide the real problems."],
            ["Agree who looks at it", "new errors need an owner, or the list just grows."],
        ] },

        { type: "h2", text: "Follow one request with OpenTelemetry" },
        { type: "p", text: "OpenTelemetry is a standard, so you can change the tool behind it without changing your code. A trace is one request, made of spans. Each span is a step with a start and an end." },
        { type: "flow", caption: "The trace ID is passed along at every step, so one view shows the whole journey.", steps: [
            ["App", "trace starts"],
            ["API", "same trace id"],
            ["Queue", "id travels in the message"],
            ["Worker", "joins the trace"],
            ["Database", "the slow span"],
        ] },
        { type: "p", text: "Automatic instrumentation covers HTTP and most databases. Add your own spans for important business steps:" },
        { type: "code", lang: "javascript", code: `import { SpanStatusCode, trace } from "@opentelemetry/api";

const tracer = trace.getTracer("reports");

export function createReport(orderId, build) {
  return tracer.startActiveSpan("report.create", async (span) => {
    span.setAttribute("order.id", orderId);
    try {
      return await build(orderId);
    } catch (error) {
      span.recordException(error);
      span.setStatus({ code: SpanStatusCode.ERROR, message: error.message });
      throw error;
    } finally {
      span.end();
    }
  });
}` },
        { type: "p", text: "Start the SDK before any other import. Libraries that are loaded earlier don't get instrumented, which is the most common reason for empty traces." },

        { type: "h2", text: "Alerts that people respect" },
        { type: "ul", items: [
            ["Alert on what users feel", "error rate and slow responses, not CPU usage."],
            ["Use percentiles", "an average hides the slowest users. Watch the 95th percentile."],
            ["Every alert needs an action", "if nobody has to do anything, it belongs on a dashboard."],
            ["Link to a short guide", "what to check first, and how to roll back."],
        ] },

        { type: "h2", text: "Start small" },
        { type: "ol", items: [
            [null, "Add Sentry to the app and the backend."],
            [null, "Put the same request ID in logs and error reports."],
            [null, "Turn on automatic tracing for the backend."],
            ["Create two alerts", "error rate and response time."],
            [null, "Add your own spans where you still can't see enough."],
        ] },
    ],
};

export default post;
