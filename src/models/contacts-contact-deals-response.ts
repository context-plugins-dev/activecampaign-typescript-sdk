import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactContactsContactDealsResponseSchema,
  type ContactContactsContactDealsResponse,
} from "./contact-contacts-contact-deals-response.js";
import { contactDealSchema, type ContactDeal } from "./contact-deal.js";
import {
  dealContactsContactDealsResponseSchema,
  type DealContactsContactDealsResponse,
} from "./deal-contacts-contact-deals-response.js";

export type ContactsContactDealsResponse = {
  contacts?: ContactContactsContactDealsResponse[];
  deals?: DealContactsContactDealsResponse[];
  contactDeals?: ContactDeal[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactDealsResponseSchema: Schema<ContactsContactDealsResponse> =
  s.object<ContactsContactDealsResponse>(
    {
      contacts: s.optional(s.array(s.lazy(() => contactContactsContactDealsResponseSchema))),
      deals: s.optional(s.array(s.lazy(() => dealContactsContactDealsResponseSchema))),
      contactDeals: s.optional(s.array(s.lazy(() => contactDealSchema))),
    },
    { additionalProperties: s.json() },
  );
