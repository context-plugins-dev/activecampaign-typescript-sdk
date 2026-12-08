import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksWithDeal = {
  deal?: string;
  contact?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksWithDealSchema: Schema<LinksWithDeal> = s.object<LinksWithDeal>(
  {
    deal: s.optional(s.string()),
    contact: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
