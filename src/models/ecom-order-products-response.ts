import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecomOrderProductWithOrderidSchema,
  type EcomOrderProductWithOrderid,
} from "./ecom-order-product-with-orderid.js";

export type EcomOrderProductsResponse = {
  ecomOrderProducts?: EcomOrderProductWithOrderid[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrderProductsResponseSchema: Schema<EcomOrderProductsResponse> =
  s.object<EcomOrderProductsResponse>(
    {
      ecomOrderProducts: s.optional(s.array(s.lazy(() => ecomOrderProductWithOrderidSchema))),
    },
    { additionalProperties: s.json() },
  );
