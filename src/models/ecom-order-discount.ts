import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EcomOrderDiscount = {
  name?: string;
  type?: string;
  orderid?: string;
  discountAmount?: string;
  id?: string;
  createdDate?: string;
  updatedDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrderDiscountSchema: Schema<EcomOrderDiscount> = s.object<EcomOrderDiscount>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    orderid: s.optional(s.string()),
    discountAmount: s.optional(s.string()),
    id: s.optional(s.string()),
    createdDate: s.optional(s.string()),
    updatedDate: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
