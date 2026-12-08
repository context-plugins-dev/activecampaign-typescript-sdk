import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactDealContactDealsRequestUpdateASecondaryContactSchema,
  type ContactDealContactDealsRequestUpdateASecondaryContact,
} from "./contact-deal-contact-deals-request-update-asecondary-contact.js";

export type ContactDealsRequestUpdateASecondaryContact = {
  contactDeal?: ContactDealContactDealsRequestUpdateASecondaryContact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDealsRequestUpdateASecondaryContactSchema: Schema<ContactDealsRequestUpdateASecondaryContact> =
  s.object<ContactDealsRequestUpdateASecondaryContact>(
    {
      contactDeal: s.optional(s.lazy(() => contactDealContactDealsRequestUpdateASecondaryContactSchema)),
    },
    { additionalProperties: s.json() },
  );
