import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksEcomOrder = {
  connection?: string;
  customer?: string;
  orderProducts?: string;
  orderDiscounts?: string;
  orderActivities?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksEcomOrderSchema: Schema<LinksEcomOrder> = s.object<LinksEcomOrder>(
  {
    connection: s.optional(s.string()),
    customer: s.optional(s.string()),
    orderProducts: s.optional(s.string()),
    orderDiscounts: s.optional(s.string()),
    orderActivities: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
