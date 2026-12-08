import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksContactDeal = {
  deal?: string;
  contact?: string;
  role?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksContactDealSchema: Schema<LinksContactDeal> = s.object<LinksContactDeal>(
  {
    deal: s.optional(s.string()),
    contact: s.optional(s.string()),
    role: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
