import { faqSchema } from "./faq";
import { programSchema } from "./program";
import { serviceSchema } from "./service";
import { siteSettingsSchema } from "./siteSettings";

export const schemaTypes = [
  siteSettingsSchema,
  serviceSchema,
  programSchema,
  faqSchema,
];
