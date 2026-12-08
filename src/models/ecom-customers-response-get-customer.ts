import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecomCustomerEcomCustomersResponseGetCustomerSchema,
  type EcomCustomerEcomCustomersResponseGetCustomer,
} from "./ecom-customer-ecom-customers-response-get-customer.js";

export type EcomCustomersResponseGetCustomer = {
  ecomCustomer?: EcomCustomerEcomCustomersResponseGetCustomer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomCustomersResponseGetCustomerSchema: Schema<EcomCustomersResponseGetCustomer> =
  s.object<EcomCustomersResponseGetCustomer>(
    {
      ecomCustomer: s.optional(s.lazy(() => ecomCustomerEcomCustomersResponseGetCustomerSchema)),
    },
    { additionalProperties: s.json() },
  );
