export const serviceSchema = {
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    { name: "name", title: "Name", type: "string" },
    { name: "slug", title: "Slug", type: "slug" },
    { name: "summary", title: "Summary", type: "text" },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: ["Injectables", "Skin Treatments", "Body and Wellness"],
      },
    },
    {
      name: "featuredItems",
      title: "Featured Items",
      type: "array",
      of: [{ type: "string" }],
    },
  ],
};
