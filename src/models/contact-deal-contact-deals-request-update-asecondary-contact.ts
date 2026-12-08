import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactDealContactDealsRequestUpdateASecondaryContact = {
  /** Deal's id */
  deal?: string;
  /** Contact's id */
  contact?: string;
  /** role id to associate with the contact */
  role?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDealContactDealsRequestUpdateASecondaryContactSchema: Schema<ContactDealContactDealsRequestUpdateASecondaryContact> =
  s.object<ContactDealContactDealsRequestUpdateASecondaryContact>(
    {
      deal: s.optional(s.string()),
      contact: s.optional(s.string()),
      role: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
