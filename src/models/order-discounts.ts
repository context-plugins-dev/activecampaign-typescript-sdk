import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrderDiscounts = {
  /** The discount code or name of the discount */
  name?: string;
  /**
   * The type of discount, either 'order' for discount on the order, or 'shipping' for free
   * shipping.
   */
  type?: string;
  /** The amount of the discount in cents. */
  discountAmount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderDiscountsSchema: Schema<OrderDiscounts> = s.object<OrderDiscounts>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    discountAmount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
