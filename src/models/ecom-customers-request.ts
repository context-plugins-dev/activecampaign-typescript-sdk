import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ecomCustomerSchema, type EcomCustomer } from "./ecom-customer.js";

export type EcomCustomersRequest = {
  ecomCustomer?: EcomCustomer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomCustomersRequestSchema: Schema<EcomCustomersRequest> = s.object<EcomCustomersRequest>(
  {
    ecomCustomer: s.optional(s.lazy(() => ecomCustomerSchema)),
  },
  { additionalProperties: s.json() },
);
