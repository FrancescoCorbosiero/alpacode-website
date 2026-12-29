/* ============================================================
   Outbox — a notification to the studio is never lost to a mail
   problem. `sendOrQueue()` sends like sendMail(); when that fails (or
   production has no transport configured) the mail waits in a JSONL
   file, on the site's data volume, and is tried again: after five
   minutes, then ever more slowly up to every six hours, and at the next
   form sent. A mail that leaves is taken out of the file, so the file
   holds only what the studio hasn't received yet.

   OUTBOX: the path (default ./data/outbox.jsonl; in Docker the volume
   at /app/data). "off" disables it. What is waiting:
     docker compose exec alpacode-website cat data/outbox.jsonl
   After a restart the queue starts again with the first form sent (the
   on-demand routes load then).

   For the mails that carry a request, never for the auto-replies: a
   late one of those is worse than none.
   ============================================================ */
import { readFile, rename, writeFile } from "node:fs/promises";
import { readEnv } from "./env";
import { appendLine, jsonlPath } from "./jsonl";
import { sendMail, type Mail } from "./mail";

const FIRST = 5 * 60_000;
const SLOWEST = 6 * 60 * 60_000;

const path = (): string | null => jsonlPath("OUTBOX", "./data/outbox.jsonl");
const production = (): boolean => readEnv("NODE_ENV") === "production";

/* One job at a time on the file: a form sent while the queue is being
   rewritten must not vanish with the old copy. */
let last: Promise<unknown> = Promise.resolve();
function alone<T>(job: () => Promise<T>): Promise<T> {
  const run = last.then(job, job);
  last = run.catch(() => undefined);
  return run;
}

let timer: ReturnType<typeof setTimeout> | null = null;
let wait = FIRST;
function later(): void {
  if (timer) return;
  timer = setTimeout(() => {
    timer = null;
    wait = Math.min(wait * 2, SLOWEST);
    void flush();
  }, wait);
  timer.unref?.();
}

async function waiting(file: string): Promise<string[]> {
  try {
    return (await readFile(file, "utf8")).split("\n").filter((l) => l.trim());
  } catch {
    return []; // no file: nothing waits
  }
}

/** Tries everything that waits, oldest first; stops at the first failure
 *  (the transport is still down). */
async function flush(): Promise<void> {
  await alone(async () => {
    const file = path();
    if (!file) return;
    const lines = await waiting(file);
    if (!lines.length) return;
    let done = 0;
    for (const line of lines) {
      let mail: Mail | null = null;
      try {
        mail = (JSON.parse(line) as { mail: Mail }).mail;
      } catch {
        /* a torn line: it can't be sent, the log has the message */
      }
      if (mail && (await sendMail(mail)) !== "sent") break;
      done++;
    }
    if (done) {
      const rest = lines.slice(done);
      // A whole new file put in place of the old one: a crash midway
      // leaves one or the other, never half.
      await writeFile(`${file}.tmp`, rest.length ? rest.join("\n") + "\n" : "", "utf8");
      await rename(`${file}.tmp`, file);
      console.info(`[outbox] ${done} delivered, ${rest.length} still waiting`);
    }
    if (done < lines.length) later();
    else wait = FIRST;
  }).catch((err) => {
    console.error(`[outbox] ${(err as Error)?.message ?? err}`);
    later();
  });
}

/** "sent" | "queued" (kept, it will leave later) | "logged" (dev, no
 *  transport) | "failed" (neither sent nor kept). */
export async function sendOrQueue(mail: Mail): Promise<"sent" | "queued" | "logged" | "failed"> {
  const res = await sendMail(mail);
  if (res === "sent") {
    void flush(); // the way is open: whatever waited goes too
    return res;
  }
  if (res === "logged" && !production()) return res;
  const kept = await alone(() => appendLine(path(), { t: new Date().toISOString(), mail }, "outbox"));
  if (!kept) return res;
  console.warn(`[outbox] kept, not lost: "${mail.subject}" leaves as soon as the mail works`);
  later();
  return "queued";
}
