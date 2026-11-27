import assert from "node:assert/strict";
import { createHmac, randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const script = readFileSync(new URL("../deployment/InquiryMailer.gs", import.meta.url), "utf8");
const secret = "local-test-secret-with-at-least-32-characters";
const inbox = "owner@example.test";

function setup({ quota = 100, fail = false, lockAvailable = true } = {}) {
  const values = new Map([["INQUIRY_SECRET", secret], ["INQUIRY_INBOX", inbox]]);
  const sent: object[] = [];
  const runtime = {
    console: { error() {} },
    PropertiesService: { getScriptProperties: () => ({
      getProperty: (key: string) => values.get(key),
      getProperties: () => Object.fromEntries(values),
      deleteProperty: (key: string) => values.delete(key),
      setProperty: (key: string, value: string) => values.set(key, value),
    }) },
    Utilities: {
      Charset: { UTF_8: "UTF-8" },
      computeHmacSha256Signature: (data: string, key: string) => [...createHmac("sha256", key).update(data).digest()],
    },
    LockService: { getScriptLock: () => ({ tryLock: () => lockAvailable, releaseLock() {} }) },
    MailApp: {
      getRemainingDailyQuota: () => quota,
      sendEmail(message: object) {
        if (fail) throw new Error("Fixture failure");
        sent.push(message);
      },
    },
    ContentService: {
      MimeType: { JSON: "json" },
      createTextOutput: (text: string) => ({ setMimeType: () => text }),
    },
  };

  const post = runInNewContext(script + "\ndoPost", runtime);
  return {
    post: (message: object, key = secret) => {
      const body = JSON.stringify(message);
      const signature = createHmac("sha256", key).update(body).digest("hex");
      return JSON.parse(post({ postData: { contents: JSON.stringify({ body, signature }) } }));
    },
    sent,
    values,
  };
}

function validMessage() {
  return {
    requestId: randomUUID(),
    issuedAt: Date.now(),
    replyTo: "visitor@example.test",
    subject: "Portfolio inquiry · Software development",
    text: "Test project description with Unicode · résumé.",
    to: "untrusted-destination@example.test",
  };
}

test("sends to the configured inbox and acknowledges same-ID retries without a second email", () => {
  const { post, sent, values } = setup();
  const message = validMessage();
  assert.deepEqual(post(message), { ok: true, requestId: message.requestId });
  assert.deepEqual(post(message), { ok: true, requestId: message.requestId });
  assert.equal(sent.length, 1);
  assert.equal(Reflect.get(sent[0], "to"), inbox);
  assert.equal(Reflect.get(sent[0], "replyTo"), message.replyTo);
  assert.ok(!JSON.stringify([...values]).includes(message.text));
});

test("rejects unsigned, expired, and invalid messages without sending", () => {
  const { post, sent } = setup();
  assert.deepEqual(post(validMessage(), "wrong-signature-key"), { ok: false });
  assert.deepEqual(post({ ...validMessage(), issuedAt: Date.now() - 310000 }), { ok: false });
  assert.deepEqual(post({ ...validMessage(), replyTo: "bad email" }), { ok: false });
  assert.equal(sent.length, 0);
});

test("quota exhaustion, lock contention and delivery failures do not acknowledge submission", () => {
  for (const scenario of [{ quota: 0 }, { fail: true }, { lockAvailable: false }]) {
    const { post, sent } = setup(scenario);
    assert.deepEqual(post(validMessage()), { ok: false });
    assert.equal(sent.length, 0);
  }
});
