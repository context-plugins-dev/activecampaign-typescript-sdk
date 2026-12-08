import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecomCustomerEcomCustomersResponseSchema,
  type EcomCustomerEcomCustomersResponse,
} from "./ecom-customer-ecom-customers-response.js";

export type EcomCustomersResponse = {
  ecomCustomer?: EcomCustomerEcomCustomersResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomCustomersResponseSchema: Schema<EcomCustomersResponse> = s.object<EcomCustomersResponse>(
  {
    ecomCustomer: s.optional(s.lazy(() => ecomCustomerEcomCustomersResponseSchema)),
  },
  { additionalProperties: s.json() },
);
