import assert from "node:assert/strict";
import { test } from "node:test";
import { inquiryLimits, validateInquiry } from "../src/lib/inquiries/schema.ts";

const serviceValues = ["web-saas-development", "ai-api-integration", "ai-application-rescue", "ai-automation", "other"];
const sample = {
  name: "  Test Visitor ",
  email: "visitor@example.test",
  service: "other",
  description: "A web application.\nIt needs better reporting.",
};

test("accepts valid required fields and trims values", () => {
  const result = validateInquiry(sample, serviceValues);
  assert.deepEqual(result.errors, {});
  assert.equal(result.values.name, "Test Visitor");
  assert.equal(result.values.timeline, "");
});

test("validates all required fields and rejects unsupported services", () => {
  assert.deepEqual(Object.keys(validateInquiry({}, serviceValues).errors), ["name", "email", "service", "description"]);
  assert.ok(validateInquiry({ ...sample, service: "unknown" }, serviceValues).errors.service);
});

test("validates email addresses and allows plus tags", () => {
  for (const email of ["no-at-sign.test", "name@example", "name@bad-.test", "name@example..test", "name@domain.test\nsecond"]) {
    assert.ok(validateInquiry({ ...sample, email }, serviceValues).errors.email, email);
  }
  assert.deepEqual(validateInquiry({ ...sample, email: "name+inquiry@example.test" }, serviceValues).errors, {});
});

test("accepts HTTP and HTTPS URLs and rejects other schemes, credentials and incomplete URLs", () => {
  for (const url of ["http://example.test", "https://example.test/app?q=1"]) {
    assert.deepEqual(validateInquiry({ ...sample, url }, serviceValues).errors, {});
  }
  for (const url of ["example.test", "ftp://example.test", "https://user:pass@example.test", "https://foo bar.test", "https:/example.test"]) {
    assert.ok(validateInquiry({ ...sample, url }, serviceValues).errors.url, url);
  }
});

test("applies field length limits and rejects non-text and unsupported control characters", () => {
  const result = validateInquiry({
    ...sample,
    description: "x".repeat(inquiryLimits.description + 1),
    company: { label: "Test" },
    budget: "Test\u0000budget",
  }, serviceValues);
  assert.deepEqual(Object.keys(result.errors), ["company", "description", "budget"]);
});
