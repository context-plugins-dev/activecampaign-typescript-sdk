import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ecomOrderDiscountSchema, type EcomOrderDiscount } from "./ecom-order-discount.js";
import {
  ecomOrderEcomOrdersResponseUpdateOrderSchema,
  type EcomOrderEcomOrdersResponseUpdateOrder,
} from "./ecom-order-ecom-orders-response-update-order.js";
import {
  ecomOrderProductWithOrderidSchema,
  type EcomOrderProductWithOrderid,
} from "./ecom-order-product-with-orderid.js";

export type EcomOrdersResponseUpdateOrder = {
  ecomOrderProducts?: EcomOrderProductWithOrderid[];
  ecomOrderDiscounts?: EcomOrderDiscount[];
  ecomOrder?: EcomOrderEcomOrdersResponseUpdateOrder;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrdersResponseUpdateOrderSchema: Schema<EcomOrdersResponseUpdateOrder> =
  s.object<EcomOrdersResponseUpdateOrder>(
    {
      ecomOrderProducts: s.optional(s.array(s.lazy(() => ecomOrderProductWithOrderidSchema))),
      ecomOrderDiscounts: s.optional(s.array(s.lazy(() => ecomOrderDiscountSchema))),
      ecomOrder: s.optional(s.lazy(() => ecomOrderEcomOrdersResponseUpdateOrderSchema)),
    },
    { additionalProperties: s.json() },
  );
