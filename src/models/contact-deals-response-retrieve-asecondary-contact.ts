import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactDealContactDealsResponseRetrieveASecondaryContactSchema,
  type ContactDealContactDealsResponseRetrieveASecondaryContact,
} from "./contact-deal-contact-deals-response-retrieve-asecondary-contact.js";

export type ContactDealsResponseRetrieveASecondaryContact = {
  contactDeal?: ContactDealContactDealsResponseRetrieveASecondaryContact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDealsResponseRetrieveASecondaryContactSchema: Schema<ContactDealsResponseRetrieveASecondaryContact> =
  s.object<ContactDealsResponseRetrieveASecondaryContact>(
    {
      contactDeal: s.optional(s.lazy(() => contactDealContactDealsResponseRetrieveASecondaryContactSchema)),
    },
    { additionalProperties: s.json() },
  );
