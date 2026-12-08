import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksEcomOrderProductSchema, type LinksEcomOrderProduct } from "./links-ecom-order-product.js";

export type EcomOrderProductWithOrderid = {
  orderid?: string;
  connectionid?: string;
  externalid?: string;
  sku?: string;
  name?: string;
  description?: string;
  price?: string;
  quantity?: string;
  category?: string;
  imageUrl?: string;
  productUrl?: string;
  createdDate?: string;
  updatedDate?: string;
  tstamp?: string;
  links?: LinksEcomOrderProduct;
  id?: string;
  ecomOrder?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrderProductWithOrderidSchema: Schema<EcomOrderProductWithOrderid> =
  s.object<EcomOrderProductWithOrderid>(
    {
      orderid: s.optional(s.string()),
      connectionid: s.optional(s.string()),
      externalid: s.optional(s.string()),
      sku: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      price: s.optional(s.string()),
      quantity: s.optional(s.string()),
      category: s.optional(s.string()),
      imageUrl: s.optional(s.string()),
      productUrl: s.optional(s.string()),
      createdDate: s.optional(s.string()),
      updatedDate: s.optional(s.string()),
      tstamp: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksEcomOrderProductSchema)),
      id: s.optional(s.string()),
      ecomOrder: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
