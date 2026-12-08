import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactDealContactDealsRequest = {
  /** Deal's id */
  deal: string;
  /** Contact's id */
  contact: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDealContactDealsRequestSchema: Schema<ContactDealContactDealsRequest> =
  s.object<ContactDealContactDealsRequest>(
    {
      deal: s.string(),
      contact: s.string(),
    },
    { additionalProperties: s.json() },
  );
