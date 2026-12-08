import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrderProductsEcomOrder = {
  /** The name of the product */
  name?: string;
  /**
   * The price of the product, in cents. (i.e. $456.78 => 45678). Must be greater than or equal to
   * zero.
   */
  price?: number;
  /** The quantity ordered. */
  quantity?: number;
  /** The id of the product in the external service. */
  externalid?: string;
  /** The category of the product. */
  category?: string;
  /** The SKU for the product */
  sku?: string;
  /** The description of the product */
  description?: string;
  /** An Image URL that displays an image of the product */
  imageUrl?: string;
  /** A URL linking to the product in your store */
  productUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderProductsEcomOrderSchema: Schema<OrderProductsEcomOrder> = s.object<OrderProductsEcomOrder>(
  {
    name: s.optional(s.string()),
    price: s.optional(s.int()),
    quantity: s.optional(s.int()),
    externalid: s.optional(s.string()),
    category: s.optional(s.string()),
    sku: s.optional(s.string()),
    description: s.optional(s.string()),
    imageUrl: s.optional(s.string()),
    productUrl: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
