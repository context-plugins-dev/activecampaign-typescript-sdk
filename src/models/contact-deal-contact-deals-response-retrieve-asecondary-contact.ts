import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksWithDealSchema, type LinksWithDeal } from "./links-with-deal.js";

export type ContactDealContactDealsResponseRetrieveASecondaryContact = {
  deal?: string;
  contact?: string;
  cdate?: string;
  links?: LinksWithDeal;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDealContactDealsResponseRetrieveASecondaryContactSchema: Schema<ContactDealContactDealsResponseRetrieveASecondaryContact> =
  s.object<ContactDealContactDealsResponseRetrieveASecondaryContact>(
    {
      deal: s.optional(s.string()),
      contact: s.optional(s.string()),
      cdate: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksWithDealSchema)),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
