// Set INQUIRY_SECRET and INQUIRY_INBOX in Project Settings → Script properties.
function doPost(event) {
  const properties = PropertiesService.getScriptProperties();
  const secret = properties.getProperty("INQUIRY_SECRET");
  const inbox = properties.getProperty("INQUIRY_INBOX");
  const contents = event && event.postData && event.postData.contents;
  if (!secret || !inbox || !contents || contents.length > 24000) return receipt(false);

  let message;
  try {
    const envelope = JSON.parse(contents);
    if (typeof envelope.body !== "string" || typeof envelope.signature !== "string") return receipt(false);
    const expected = Utilities.computeHmacSha256Signature(envelope.body, secret, Utilities.Charset.UTF_8)
      .map((byte) => (byte & 255).toString(16).padStart(2, "0")).join("");
    if (!equalSignature(expected, envelope.signature)) return receipt(false);
    message = JSON.parse(envelope.body);
    if (!message || typeof message.issuedAt !== "number" || Math.abs(Date.now() - message.issuedAt) > 300000 ||
        typeof message.requestId !== "string" || !/^[a-f0-9-]{36}$/i.test(message.requestId) ||
        typeof message.replyTo !== "string" || !/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(message.replyTo) ||
        typeof message.subject !== "string" || message.subject.length > 120 ||
        typeof message.text !== "string" || message.text.length > 6000) return receipt(false);
  } catch {
    return receipt(false);
  }

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(4000)) return receipt(false);
  try {
    const now = Date.now();
    const key = "inquiry:" + message.requestId;
    const current = properties.getProperties();
    for (const name of Object.keys(current)) {
      if (name.startsWith("inquiry:") && Number(current[name]) <= now) properties.deleteProperty(name);
    }
    if (Number(current[key]) > now) return receipt(true, message.requestId);
    if (MailApp.getRemainingDailyQuota() < 1) return receipt(false);

    MailApp.sendEmail({ to: inbox, replyTo: message.replyTo, subject: message.subject, body: message.text });
    properties.setProperty(key, String(now + 86400000));
    return receipt(true, message.requestId);
  } catch (error) {
    console.error("Inquiry mail could not be confirmed", error && error.name);
    return receipt(false);
  } finally {
    lock.releaseLock();
  }
}

function equalSignature(expected, received) {
  if (expected.length !== received.length) return false;
  let mismatch = 0;
  for (let index = 0; index < expected.length; index++) {
    mismatch |= expected.charCodeAt(index) ^ received.charCodeAt(index);
  }
  return mismatch === 0;
}

function receipt(ok, requestId) {
  return ContentService.createTextOutput(JSON.stringify({ ok, requestId }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Run once in the editor to authorize MailApp for the owner without sending an email.
function authorizeMailer() {
  MailApp.getRemainingDailyQuota();
}
