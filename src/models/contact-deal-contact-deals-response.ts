import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksWithDealSchema, type LinksWithDeal } from "./links-with-deal.js";

export type ContactDealContactDealsResponse = {
  /** @default 0 */
  contact?: number;
  /** @default 0 */
  deal?: number;
  cdate?: string;
  links?: LinksWithDeal;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDealContactDealsResponseSchema: Schema<ContactDealContactDealsResponse> =
  s.object<ContactDealContactDealsResponse>(
    {
      contact: s.defaulted(s.int(), 0),
      deal: s.defaulted(s.int(), 0),
      cdate: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksWithDealSchema)),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
