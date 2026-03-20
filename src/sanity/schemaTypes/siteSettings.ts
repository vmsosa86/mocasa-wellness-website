export const siteSettingsSchema = {
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    { name: "title", title: "Site Title", type: "string" },
    { name: "description", title: "Meta Description", type: "text" },
    { name: "phone", title: "Phone", type: "string" },
    { name: "bookingUrl", title: "Booking URL", type: "url" },
    { name: "address", title: "Address", type: "string" },
  ],
};
