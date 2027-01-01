const post = {
    blocks: [
        { type: "p", text: "Payment code has two nightmares: charging someone twice, and delivering an order nobody paid for. A few rules prevent both, whichever gateway you use." },

        { type: "h2", text: "Who decides that it's paid?" },
        { type: "flow", caption: "Only the backend marks an order as paid, and only after hearing from the gateway.", steps: [
            ["App", "asks to pay for an order"],
            ["Backend", "creates a payment with its own price"],
            ["Gateway", "collects the card details"],
            ["Webhook", "tells the backend the result"],
            ["Order", "marked as paid"],
        ] },
        { type: "ul", items: [
            ["Never trust an amount from the app", "look up the price on the server."],
            ["Never trust \"success\" from the app", "it can be faked, or lost when the phone dies."],
            ["Never touch card numbers", "use the gateway's own form or SDK, so that card data never reaches your server."],
        ] },

        { type: "h2", text: "Verify the webhook" },
        { type: "p", text: "Anyone can send a request to your webhook URL. The signature proves it came from the gateway. Calculate it over the raw body, before any JSON parsing." },
        { type: "code", lang: "javascript", code: `import { createHmac, timingSafeEqual } from "node:crypto";

export function isValidSignature(rawBody, signature, secret) {
  if (typeof signature !== "string") return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(rawBody).digest("hex"));
  const received = Buffer.from(signature);
  return expected.length === received.length && timingSafeEqual(expected, received);
}` },
        { type: "p", text: "Header names and signature formats differ, so use your gateway's own library when it has one. Some also sign a timestamp, so that old messages can't be replayed." },

        { type: "h2", text: "Handle every event once" },
        { type: "p", text: "Gateways send the same event again when they don't get a quick answer. Save the event ID under a unique constraint and ignore repeats:" },
        { type: "code", lang: "javascript", code: `export async function handlePaymentEvent(event, db) {
  return db.transaction(async (tx) => {
    const isNew = await tx.insertEventOnce(event.id); // unique index on the id
    if (!isNew) return "duplicate";

    const order = await tx.findOrder(event.orderId);
    if (!order) throw new Error("Unknown order " + event.orderId);
    if (order.amount !== event.amount || order.currency !== event.currency) {
      throw new Error("Amount does not match order " + order.id);
    }
    await tx.markPaid(order.id, event.paymentId);
    return "paid";
  });
}` },
        { type: "p", text: "The same applies in the other direction. When you create a payment, send an idempotency key based on your order ID, so a retry after a timeout doesn't create a second charge." },

        { type: "h2", text: "Money is not a float" },
        { type: "p", text: "0.1 + 0.2 is not 0.3 in floating-point numbers. Store the smallest unit as a whole number, such as 49900 paise for 499 rupees, together with the currency." },

        { type: "h2", text: "Order states" },
        { type: "table", head: ["State", "Moves to"], rows: [
            ["created", "pending, cancelled"],
            ["pending", "paid, failed"],
            ["failed", "pending, when the user tries again"],
            ["paid", "refunded, partly refunded"],
        ] },

        { type: "h2", text: "Test before launch" },
        { type: "ul", items: [
            ["Close the app just after paying", "the order must still become paid."],
            ["Send the same webhook twice", "only one delivery."],
            ["Send a webhook with a wrong signature", "rejected."],
            ["Let a payment stay pending", "some bank methods take minutes or longer."],
            ["Reconcile daily", "compare the gateway's list with yours and report every difference."],
        ] },
    ],
};

export default post;
