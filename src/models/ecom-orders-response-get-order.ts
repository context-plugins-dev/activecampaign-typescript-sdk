import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecomOrderEcomOrdersResponseGetOrderSchema,
  type EcomOrderEcomOrdersResponseGetOrder,
} from "./ecom-order-ecom-orders-response-get-order.js";

export type EcomOrdersResponseGetOrder = {
  ecomOrder?: EcomOrderEcomOrdersResponseGetOrder;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrdersResponseGetOrderSchema: Schema<EcomOrdersResponseGetOrder> =
  s.object<EcomOrdersResponseGetOrder>(
    {
      ecomOrder: s.optional(s.lazy(() => ecomOrderEcomOrdersResponseGetOrderSchema)),
    },
    { additionalProperties: s.json() },
  );
