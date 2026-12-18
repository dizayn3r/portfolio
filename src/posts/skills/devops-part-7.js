const post = {
    blocks: [
        { type: "p", text: "Reports, image processing and data syncs don't belong in a web request. Lambda runs the code, SQS makes sure no job is lost, and S3 keeps the files." },
        { type: "flow", caption: "The queue protects you from sudden peaks and from failures.", steps: [
            ["App", "uploads with a signed link"],
            ["S3", "stores the file"],
            ["SQS", "holds the job"],
            ["Lambda", "processes a batch"],
            ["Dead-letter queue", "jobs that keep failing"],
        ] },

        { type: "h2", text: "A handler that fails well" },
        { type: "p", text: "Lambda receives messages in batches. If one of ten fails and you throw an error, all ten come back. Report only the ones that failed:" },
        { type: "code", lang: "javascript", code: `export function createHandler({ process, log = console }) {
  return async (event) => {
    const results = await Promise.allSettled(
      event.Records.map(async (record) => process(JSON.parse(record.body), record.messageId)),
    );

    const batchItemFailures = [];
    results.forEach((result, index) => {
      if (result.status === "rejected") {
        const { messageId } = event.Records[index];
        log.error("Message failed", messageId, result.reason);
        batchItemFailures.push({ itemIdentifier: messageId });
      }
    });
    return { batchItemFailures };
  };
}` },
        { type: "p", text: "This works only if ReportBatchItemFailures is turned on in the event source mapping. Without it, Lambda treats the whole batch as successful, and the failed messages are lost." },
        { type: "p", text: "The async callback matters too. If JSON.parse fails on a broken message, an async function turns that into a rejected promise, so it counts as one failed message. Without async, the error would escape and fail the whole batch." },

        { type: "h2", text: "The same message can arrive twice" },
        { type: "p", text: "Standard SQS queues deliver at least once. Make the work safe to repeat:" },
        { type: "ul", items: [
            ["Use a natural key", "write the result under the job's ID, so that a second run overwrites the same row."],
            ["Or remember finished IDs", "in a table with a unique key and an expiry."],
            ["Be careful with emails and payments", "those can't be overwritten, so record them before and after sending."],
        ] },

        { type: "h2", text: "Settings that matter" },
        { type: "table", head: ["Setting", "Advice"], rows: [
            ["Visibility timeout", "At least six times the function's timeout"],
            ["Maximum receives", "About 3 to 5, then move to the dead-letter queue"],
            ["Dead-letter queue alarm", "Alert as soon as it holds one message"],
            ["Maximum concurrency", "Limit it, so that Lambda doesn't overload your database"],
            ["Memory", "More memory also means more CPU, and is sometimes cheaper overall"],
        ] },

        { type: "h2", text: "Upload straight to S3" },
        { type: "p", text: "Don't pass large files through your API. Give the client a link that works for a few minutes:" },
        { type: "code", lang: "javascript", code: `import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "node:crypto";

const s3 = new S3Client({});
const allowed = new Map([["image/jpeg", "jpg"], ["image/png", "png"]]);

export async function createUploadUrl(userId, contentType) {
  const extension = allowed.get(contentType);
  if (!extension) throw new Error("File type not allowed");

  const key = "uploads/" + userId + "/" + randomUUID() + "." + extension;
  const command = new PutObjectCommand({
    Bucket: process.env.UPLOAD_BUCKET,
    Key: key,
    ContentType: contentType,
  });
  return { key, url: await getSignedUrl(s3, command, { expiresIn: 300 }) };
}` },
        { type: "p", text: "Create the key on the server. If the client chooses it, one user can overwrite another user's file." },

        { type: "h2", text: "Avoid the endless loop" },
        { type: "p", text: "A function that runs on every new file and writes its result to the same place starts itself again, forever, at your cost. Write results to another bucket, or at least use a different prefix in the trigger." },

        { type: "h2", text: "When Lambda is the wrong choice" },
        { type: "ul", items: [
            ["Jobs longer than 15 minutes", "use a container task."],
            ["Steady heavy traffic", "a normal server is often cheaper."],
            ["Many database connections", "each running copy opens its own. Use a connection pooler."],
        ] },
    ],
};

export default post;
