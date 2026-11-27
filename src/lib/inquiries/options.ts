import { services } from "@/content/services";

export const inquiryOptions = [
  ...services.map(({ slug, title }) => ({ value: slug, label: title })),
  { value: "other", label: "Other / Not sure" },
];
