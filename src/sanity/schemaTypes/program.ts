export const programSchema = {
  name: "program",
  title: "Program",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string" },
    { name: "slug", title: "Slug", type: "slug" },
    { name: "summary", title: "Summary", type: "text" },
    { name: "ctaLabel", title: "CTA Label", type: "string" },
    { name: "ctaUrl", title: "CTA URL", type: "url" },
  ],
};
