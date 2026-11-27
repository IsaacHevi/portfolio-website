export const inquiryLimits = {
  name: 100, email: 254, company: 120, service: 40, description: 3000,
  url: 500, budget: 100, timeline: 100,
} as const;

export type InquiryField = keyof typeof inquiryLimits;
export type Inquiry = Record<InquiryField, string>;
export type FieldErrors = Partial<Record<InquiryField, string>>;

const fields = Object.keys(inquiryLimits) as InquiryField[];
const required: Partial<Record<InquiryField, string>> = {
  name: "Enter your full name.",
  email: "Enter your email address.",
  service: "Choose a service, or select Other / Not sure.",
  description: "Describe what you need help with.",
};

export const emptyInquiry: Inquiry = {
  name: "", email: "", company: "", service: "", description: "", url: "", budget: "", timeline: "",
};

export function validEmail(value: string) {
  const parts = value.split("@");
  if (value.length > inquiryLimits.email || parts.length !== 2) return false;
  const [local, domain] = parts;
  return local.length <= 64 && /^[\w.!#$%&'*+/=?^{}|~-]+$/u.test(local) &&
    !local.startsWith(".") && !local.endsWith(".") && !local.includes("..") &&
    domain.includes(".") && domain.split(".").every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/iu.test(label));
}

function validWebsite(value: string) {
  try {
    const url = new URL(value);
    return /^https?:\/\//iu.test(value) && Boolean(url.hostname) && !url.username && !url.password &&
      !/\s/u.test(value);
  } catch {
    return false;
  }
}

export function validateInquiry(input: unknown, serviceValues: readonly string[]) {
  const errors: FieldErrors = {};
  const values = { ...emptyInquiry };
  const data = input && typeof input === "object" && !Array.isArray(input)
    ? input as Record<string, unknown>
    : {};

  for (const field of fields) {
    const raw = data[field];
    if (raw !== undefined && typeof raw !== "string") {
      errors[field] = "Enter a text value.";
      continue;
    }
    const value = (raw ?? "").trim();
    values[field] = value;

    if (value.length > inquiryLimits[field]) {
      errors[field] = `Use ${inquiryLimits[field]} characters or fewer.`;
    } else if (!value && required[field]) {
      errors[field] = required[field];
    } else if ([...value].some((character) => {
      const code = character.charCodeAt(0);
      return (code < 32 || code === 127) && !(field === "description" && "\n\r\t".includes(character));
    })) {
      errors[field] = "Remove unsupported characters.";
    }
  }

  if (values.email && !errors.email && !validEmail(values.email)) {
    const parts = values.email.split("@");
    if (!values.email.includes("@")) {
      errors.email = "Include an @ symbol in the email address (for example, name@company.com).";
    } else if (parts.length > 2) {
      errors.email = "Use only one @ symbol in the email address.";
    } else if (!parts[1]?.includes(".")) {
      errors.email = "Include a domain name after @ (for example, name@company.com).";
    } else {
      errors.email = "Enter a valid email address (for example, name@company.com).";
    }
  }
  if (values.url && !errors.url && !validWebsite(values.url)) {
    errors.url = /^https?:\/\//iu.test(values.url)
      ? "Enter a valid website address (for example, https://example.com)."
      : "Start the website address with https:// or http:// (for example, https://example.com).";
  }
  if (values.service && !errors.service && !serviceValues.includes(values.service)) {
    errors.service = required.service;
  }
  return { values, errors };
}
