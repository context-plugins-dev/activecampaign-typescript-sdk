import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecomCustomerWithTotalRevenueSchema,
  type EcomCustomerWithTotalRevenue,
} from "./ecom-customer-with-total-revenue.js";

export type EcomCustomersResponseUpdateCustomer = {
  ecomCustomer?: EcomCustomerWithTotalRevenue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomCustomersResponseUpdateCustomerSchema: Schema<EcomCustomersResponseUpdateCustomer> =
  s.object<EcomCustomersResponseUpdateCustomer>(
    {
      ecomCustomer: s.optional(s.lazy(() => ecomCustomerWithTotalRevenueSchema)),
    },
    { additionalProperties: s.json() },
  );
