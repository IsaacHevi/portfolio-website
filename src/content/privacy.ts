export const privacy = {
  title: "Privacy policy",
  introduction: "How this portfolio handles website visits and project inquiries, and how to ask about information you’ve shared.",
  sections: [
    {
      title: "Project inquiries",
      paragraphs: [
        "When the inquiry form is available, it sends the details you enter to the website server. This includes your name, email address, requested service and project description, plus any company name, website, budget or timeline you choose to include.",
        "The server checks the submission and sends it to my project inbox through the configured email service. Inquiry records are kept in the inbox and handled by the email services involved in delivery. The website has no inquiry database. If you email me directly, the email services involved process your message.",
        "I use inquiry details to respond, discuss your requirements and follow up. Share only what’s needed at this stage and leave out passwords, access keys and sensitive records.",
      ],
    },
    {
      title: "Website visits",
      paragraphs: [
        "The hosting provider may process technical information, such as your IP address and the page requested, to deliver the website and operate its service. The contact form uses short-lived, in-memory limits to reduce repeated or automated submissions.",
        "If you follow a link to another website, that site handles your visit under its own privacy policy.",
      ],
    },
  ],
} as const;
