import profilePicture from "../../profile-pic.png";
import { validEmail } from "@/lib/inquiries/schema";
import type { EditorialImage } from "@/lib/editorial-image";

type SiteConfig = {
  name: string;
  title: string;
  positioning: string;
  reach: string;
  email: string;
  socials: readonly { label: string; href: string }[];
  portrait: EditorialImage | null;
  availability: string | null;
};

const configuredEmail = process.env.SITE_EMAIL?.trim() ?? "";
const publicEmail = "heviisaacselase@gmail.com";

export const site: SiteConfig = {
  name: "Isaac Hevi",
  title: "Freelance AI & Full Stack Developer",
  positioning: "Helping founders and businesses build, fix, integrate and automate software.",
  reach: "Working with clients worldwide",
  email: validEmail(configuredEmail) ? configuredEmail : publicEmail,
  socials: [{ label: "X profile", href: "https://x.com/isaac_dev0" }],
  portrait: { src: profilePicture, alt: "Portrait of Isaac Hevi" },
  availability: null,
};
