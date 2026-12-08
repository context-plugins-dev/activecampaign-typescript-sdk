import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactDealContactDealsResponseListAllSecondaryContactsSchema,
  type ContactDealContactDealsResponseListAllSecondaryContacts,
} from "./contact-deal-contact-deals-response-list-all-secondary-contacts.js";
import {
  metaContactDealsResponseSchema,
  type MetaContactDealsResponse,
} from "./meta-contact-deals-response.js";

export type ContactDealsResponseListAllSecondaryContacts = {
  contactDeals?: ContactDealContactDealsResponseListAllSecondaryContacts[];
  meta?: MetaContactDealsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDealsResponseListAllSecondaryContactsSchema: Schema<ContactDealsResponseListAllSecondaryContacts> =
  s.object<ContactDealsResponseListAllSecondaryContacts>(
    {
      contactDeals: s.optional(
        s.array(s.lazy(() => contactDealContactDealsResponseListAllSecondaryContactsSchema)),
      ),
      meta: s.optional(s.lazy(() => metaContactDealsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
