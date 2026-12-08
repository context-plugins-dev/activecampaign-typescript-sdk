import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EcomOrderProduct = {
  externalid?: string;
  name?: string;
  /** @default 0 */
  price?: number;
  /** @default 0 */
  quantity?: number;
  category?: string;
  sku?: string;
  description?: string;
  imageUrl?: string;
  productUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrderProductSchema: Schema<EcomOrderProduct> = s.object<EcomOrderProduct>(
  {
    externalid: s.optional(s.string()),
    name: s.optional(s.string()),
    price: s.defaulted(s.int(), 0),
    quantity: s.defaulted(s.int(), 0),
    category: s.optional(s.string()),
    sku: s.optional(s.string()),
    description: s.optional(s.string()),
    imageUrl: s.optional(s.string()),
    productUrl: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
