import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionSchema, type Connection } from "./connection.js";
import { ecomOrderDiscountSchema, type EcomOrderDiscount } from "./ecom-order-discount.js";
import {
  ecomOrderEcomOrdersResponseSchema,
  type EcomOrderEcomOrdersResponse,
} from "./ecom-order-ecom-orders-response.js";
import { ecomOrderProductSchema, type EcomOrderProduct } from "./ecom-order-product.js";

export type EcomOrdersResponse = {
  connections?: Connection[];
  ecomOrderProducts?: EcomOrderProduct[];
  ecomOrderDiscounts?: EcomOrderDiscount[];
  ecomOrder?: EcomOrderEcomOrdersResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrdersResponseSchema: Schema<EcomOrdersResponse> = s.object<EcomOrdersResponse>(
  {
    connections: s.optional(s.array(s.lazy(() => connectionSchema))),
    ecomOrderProducts: s.optional(s.array(s.lazy(() => ecomOrderProductSchema))),
    ecomOrderDiscounts: s.optional(s.array(s.lazy(() => ecomOrderDiscountSchema))),
    ecomOrder: s.optional(s.lazy(() => ecomOrderEcomOrdersResponseSchema)),
  },
  { additionalProperties: s.json() },
);
