const post = {
    blocks: [
        { type: "p", text: "MongoDB lets you store anything, which is why the design matters. The main question is not \"what are my entities?\" but \"what does each screen read?\"" },

        { type: "h2", text: "Embed or reference?" },
        { type: "table", head: ["Embed when", "Reference when"], rows: [
            ["You always read them together", "You read them separately"],
            ["The list stays small", "The list can grow without limit"],
            ["The child has no life of its own", "Many documents share the child"],
        ] },
        { type: "p", text: "An order embeds its lines. A customer does not embed all their orders, because that array grows forever and a document can't be larger than 16 MB." },

        { type: "h2", text: "A schema with sensible rules" },
        { type: "code", lang: "javascript", code: `import mongoose from "mongoose";

const inspectionSchema = new mongoose.Schema(
  {
    vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: true },
    status: { type: String, enum: ["open", "closed"], default: "open" },
    readings: [{ _id: false, position: String, depthMm: { type: Number, min: 0 } }],
  },
  { timestamps: true },
);

// Serves: open inspections of one vehicle, newest first
inspectionSchema.index({ vehicleId: 1, status: 1, createdAt: -1 });

export const Inspection = mongoose.model("Inspection", inspectionSchema);` },

        { type: "h2", text: "Index order: equality, sort, range" },
        { type: "p", text: "Put fields you match exactly first, then the field you sort by, then fields you filter by range. With that order MongoDB reads the rows already sorted and stops early." },
        { type: "code", lang: "javascript", code: `const latest = await Inspection.find({ vehicleId, status: "open" })
  .sort({ createdAt: -1 })
  .limit(20)
  .select("status createdAt")
  .lean(); // plain objects: faster when you only read` },

        { type: "h2", text: "Read the explain plan" },
        { type: "code", lang: "javascript", code: `const plan = await Inspection.find({ vehicleId, status: "open" })
  .sort({ createdAt: -1 })
  .explain("executionStats");` },
        { type: "ul", items: [
            ["IXSCAN is good, COLLSCAN is not", "a collection scan reads every document."],
            ["A SORT stage means the index didn't help with sorting", "check the field order."],
            ["Compare documents examined with documents returned", "the numbers should be close."],
        ] },

        { type: "h2", text: "Aggregation: filter first" },
        { type: "flow", caption: "Each stage should pass on less data than it received.", steps: [
            ["$match", "use the index"],
            ["$sort and $limit", "cut early"],
            ["$lookup", "join a few rows"],
            ["$project", "keep only needed fields"],
        ] },
        { type: "p", text: "A $lookup before $match joins thousands of documents only to throw them away." },

        { type: "h2", text: "Mongoose details that bite" },
        { type: "ul", items: [
            ["updateOne skips some checks", "pass runValidators: true to apply the schema rules."],
            ["populate in a loop is slow", "populate once on the whole query."],
            ["autoIndex in production", "building an index on a large collection at startup hurts. Create indexes in a migration instead."],
            ["save compared with update", "use $inc and $set for counters and single fields, so that two requests can't overwrite each other."],
        ] },

        { type: "h2", text: "Transactions" },
        { type: "p", text: "An update to one document is always atomic, so good embedding removes most needs for transactions. Use one when two documents must change together, and keep it short." },
    ],
};

export default post;
