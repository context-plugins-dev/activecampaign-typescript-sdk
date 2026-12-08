import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecomOrderEcomOrdersRequestSchema,
  type EcomOrderEcomOrdersRequest,
} from "./ecom-order-ecom-orders-request.js";

export type EcomOrdersRequestUpdateOrder = {
  ecomOrder?: EcomOrderEcomOrdersRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrdersRequestUpdateOrderSchema: Schema<EcomOrdersRequestUpdateOrder> =
  s.object<EcomOrdersRequestUpdateOrder>(
    {
      ecomOrder: s.optional(s.lazy(() => ecomOrderEcomOrdersRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
