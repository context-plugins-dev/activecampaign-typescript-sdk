import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecomCustomerEcomCustomersRequestSchema,
  type EcomCustomerEcomCustomersRequest,
} from "./ecom-customer-ecom-customers-request.js";

export type EcomCustomersRequestUpdateCustomer = {
  ecomCustomer?: EcomCustomerEcomCustomersRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomCustomersRequestUpdateCustomerSchema: Schema<EcomCustomersRequestUpdateCustomer> =
  s.object<EcomCustomersRequestUpdateCustomer>(
    {
      ecomCustomer: s.optional(s.lazy(() => ecomCustomerEcomCustomersRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
