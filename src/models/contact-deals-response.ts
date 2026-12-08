import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactDealContactDealsResponseSchema,
  type ContactDealContactDealsResponse,
} from "./contact-deal-contact-deals-response.js";
import {
  dealContactDealsResponseSchema,
  type DealContactDealsResponse,
} from "./deal-contact-deals-response.js";

export type ContactDealsResponse = {
  deals?: DealContactDealsResponse[];
  contactDeal?: ContactDealContactDealsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDealsResponseSchema: Schema<ContactDealsResponse> = s.object<ContactDealsResponse>(
  {
    deals: s.optional(s.array(s.lazy(() => dealContactDealsResponseSchema))),
    contactDeal: s.optional(s.lazy(() => contactDealContactDealsResponseSchema)),
  },
  { additionalProperties: s.json() },
);
