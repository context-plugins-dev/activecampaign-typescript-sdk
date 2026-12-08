import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecomOrderProductWithOrderidSchema,
  type EcomOrderProductWithOrderid,
} from "./ecom-order-product-with-orderid.js";

export type EcomOrderProductsResponseRetrieveAnEcomorderproduct = {
  ecomOrderProduct?: EcomOrderProductWithOrderid;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrderProductsResponseRetrieveAnEcomorderproductSchema: Schema<EcomOrderProductsResponseRetrieveAnEcomorderproduct> =
  s.object<EcomOrderProductsResponseRetrieveAnEcomorderproduct>(
    {
      ecomOrderProduct: s.optional(s.lazy(() => ecomOrderProductWithOrderidSchema)),
    },
    { additionalProperties: s.json() },
  );
