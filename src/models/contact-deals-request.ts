import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactDealContactDealsRequestSchema,
  type ContactDealContactDealsRequest,
} from "./contact-deal-contact-deals-request.js";

export type ContactDealsRequest = {
  contactDeal?: ContactDealContactDealsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDealsRequestSchema: Schema<ContactDealsRequest> = s.object<ContactDealsRequest>(
  {
    contactDeal: s.optional(s.lazy(() => contactDealContactDealsRequestSchema)),
  },
  { additionalProperties: s.json() },
);
