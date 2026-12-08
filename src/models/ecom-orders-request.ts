import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ecomOrderSchema, type EcomOrder } from "./ecom-order.js";

export type EcomOrdersRequest = {
  ecomOrder?: EcomOrder;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrdersRequestSchema: Schema<EcomOrdersRequest> = s.object<EcomOrdersRequest>(
  {
    ecomOrder: s.optional(s.lazy(() => ecomOrderSchema)),
  },
  { additionalProperties: s.json() },
);
