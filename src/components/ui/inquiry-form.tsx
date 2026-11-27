"use client";

import { useRef, useState, type SubmitEvent } from "react";
import { trackEvent } from "@/lib/analytics/client";
import { inquiryLimits, validateInquiry, type FieldErrors, type InquiryField } from "@/lib/inquiries/schema";
import { FieldLayout, FormField } from "./form-field";

type Feedback = {
  state: "idle" | "sending" | "error" | "success";
  message?: string;
  errors?: FieldErrors;
};

export function InquiryForm({
  serviceOptions,
  selectedService,
  analyticsEnabled,
}: {
  serviceOptions: readonly { value: string; label: string }[];
  selectedService?: string;
  analyticsEnabled: boolean;
}) {
  const [feedback, setFeedback] = useState<Feedback>({ state: "idle" });
  const sending = useRef(false);
  const attempt = useRef<{ payload: string; id: string } | null>(null);
  const feedbackHeading = useRef<HTMLHeadingElement>(null);
  const errorSummary = useRef<HTMLDivElement>(null);

  function showError(message: string, errors?: FieldErrors) {
    setFeedback({ state: "error", message, errors });
    requestAnimationFrame(() => errorSummary.current?.focus());
  }

  function clearFieldError(field: InquiryField) {
    if (!feedback.errors?.[field]) return;
    setFeedback((prev) => {
      if (!prev.errors?.[field]) return prev;
      const nextErrors = { ...prev.errors };
      delete nextErrors[field];
      return { ...prev, errors: nextErrors };
    });
  }

  async function submitInquiry(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const formData = new FormData(event.currentTarget);
    const { values, errors } = validateInquiry(
      Object.fromEntries(formData),
      serviceOptions.map(({ value }) => value),
    );

    if (Object.keys(errors).length) {
      showError("Review the highlighted fields and try again.", errors);
      return;
    }

    sending.current = true;
    setFeedback({ state: "sending" });

    try {
      const payload = JSON.stringify(values);
      if (attempt.current?.payload !== payload) {
        attempt.current = { payload, id: crypto.randomUUID() };
      }

      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: values,
          websiteConfirmation: formData.get("websiteConfirmation"),
          requestId: attempt.current.id,
        }),
      });
      const result = await response.json() as { ok?: boolean; message?: string; errors?: FieldErrors };

      if (!response.ok || result.ok !== true) {
        showError(result.message ?? "The inquiry could not be submitted. Try again shortly.", result.errors);
        return;
      }

      attempt.current = null;
      setFeedback({ state: "success" });
      requestAnimationFrame(() => feedbackHeading.current?.focus());
      if (analyticsEnabled) trackEvent("inquiry_success", "/contact");
    } catch {
      showError("I couldn’t confirm your submission. Your entries are still here. Check your connection and try again.");
    } finally {
      sending.current = false;
    }
  }

  if (feedback.state === "success") {
    return (
      <section className="inquiry-success" aria-labelledby="inquiry-success">
        <h2 className="section-heading" id="inquiry-success" tabIndex={-1} ref={feedbackHeading}>Inquiry submitted.</h2>
        <p>I’ll follow up using the email address you included.</p>
      </section>
    );
  }

  const errors = feedback.errors;
  const pending = feedback.state === "sending";

  return (
    <>
      <noscript>
        <style>{".inquiry-form { display: none !important }"}</style>
        <p>Enable JavaScript to use this form, or use direct email when available.</p>
      </noscript>
      <form
        className="inquiry-form"
        action="/api/inquiries"
        method="post"
        noValidate
        onSubmit={submitInquiry}
        onChange={(event) => {
          const target = event.target;
          if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement) {
            clearFieldError(target.name as InquiryField);
          }
        }}
        aria-busy={pending}
      >
        <p className="form-note" id="inquiry-note">Fields marked required must be filled in. Leave out passwords, access keys and sensitive records.</p>
        {feedback.state === "error" && (
          <div ref={errorSummary} className="inquiry-error" role="alert" tabIndex={-1}>
            <p>{feedback.message}</p>
            {errors && (
              <ul className="editorial-bullets">
                {Object.entries(errors).map(([field, message]) => (
                  <li key={field}><a className="text-link" href={`#inquiry-${field}`}>{message}</a></li>
                ))}
              </ul>
            )}
          </div>
        )}
        <div className="inquiry-fields">
          <FormField label="Full name" name="name" autoComplete="name" maxLength={inquiryLimits.name} required error={errors?.name} />
          <FormField label="Email address" name="email" type="email" autoComplete="email" maxLength={inquiryLimits.email} required error={errors?.email} />
          <FormField label="Company or business name" name="company" autoComplete="organization" maxLength={inquiryLimits.company} error={errors?.company} />
          <FieldLayout id="inquiry-service" label="Service" required error={errors?.service}>
            <select
              id="inquiry-service"
              name="service"
              defaultValue={selectedService ?? ""}
              required
              aria-invalid={errors?.service ? true : undefined}
              aria-describedby={errors?.service ? "inquiry-service-error" : undefined}
            >
              <option value="">Select a service</option>
              {serviceOptions.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </FieldLayout>
          <div className="inquiry-field-wide">
            <FormField label="Project description" name="description" multiline rows={5} maxLength={inquiryLimits.description} required error={errors?.description} />
          </div>
          <div className="inquiry-field-wide">
            <FormField label="Existing website or application URL (optional)" name="url" type="url" inputMode="url" autoComplete="url" placeholder="https://example.com" maxLength={inquiryLimits.url} error={errors?.url} />
          </div>
          <FormField label="Estimated budget" name="budget" maxLength={inquiryLimits.budget} error={errors?.budget} />
          <FormField label="Desired timeline" name="timeline" maxLength={inquiryLimits.timeline} error={errors?.timeline} />
        </div>
        <div hidden>
          <input name="websiteConfirmation" autoComplete="off" tabIndex={-1} aria-label="Leave this field empty" />
        </div>
        <button className="action action--primary" type="submit" aria-disabled={pending} aria-describedby="inquiry-note">
          {pending ? "Sending inquiry…" : "Send inquiry"}
        </button>
        <span className="sr-only" role="status">{pending ? "Submitting your inquiry." : ""}</span>
      </form>
    </>
  );
}
