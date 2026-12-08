import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactDealContactDealsResponseUpdateASecondaryContactWithDealsSchema,
  type ContactDealContactDealsResponseUpdateASecondaryContactWithDeals,
} from "./contact-deal-contact-deals-response-update-asecondary-contact-with-deals.js";
import {
  dealContactDealsResponseSchema,
  type DealContactDealsResponse,
} from "./deal-contact-deals-response.js";

export type ContactDealsResponseUpdateASecondaryContactWithDeals = {
  deals?: DealContactDealsResponse[];
  contactDeal?: ContactDealContactDealsResponseUpdateASecondaryContactWithDeals;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDealsResponseUpdateASecondaryContactWithDealsSchema: Schema<ContactDealsResponseUpdateASecondaryContactWithDeals> =
  s.object<ContactDealsResponseUpdateASecondaryContactWithDeals>(
    {
      deals: s.optional(s.array(s.lazy(() => dealContactDealsResponseSchema))),
      contactDeal: s.optional(
        s.lazy(() => contactDealContactDealsResponseUpdateASecondaryContactWithDealsSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
