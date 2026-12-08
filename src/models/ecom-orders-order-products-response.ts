import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecomOrderProductWithOrderidSchema,
  type EcomOrderProductWithOrderid,
} from "./ecom-order-product-with-orderid.js";

export type EcomOrdersOrderProductsResponse = {
  ecomOrderProducts?: EcomOrderProductWithOrderid[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrdersOrderProductsResponseSchema: Schema<EcomOrdersOrderProductsResponse> =
  s.object<EcomOrdersOrderProductsResponse>(
    {
      ecomOrderProducts: s.optional(s.array(s.lazy(() => ecomOrderProductWithOrderidSchema))),
    },
    { additionalProperties: s.json() },
  );
