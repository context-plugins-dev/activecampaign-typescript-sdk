import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3EcommerceApiSchema,
  type LinksActiveCampaignApiV3EcommerceApi,
} from "./links-active-campaign-api-v3-ecommerce-api.js";

export type EcomCustomerEcomCustomersResponseGetCustomer = {
  connectionid?: string;
  externalid?: string;
  email?: string;
  totalRevenue?: string;
  totalOrders?: string;
  totalProducts?: string;
  avgRevenuePerOrder?: string;
  avgProductCategory?: string;
  tstamp?: string;
  acceptsMarketing?: string;
  links?: LinksActiveCampaignApiV3EcommerceApi;
  id?: string;
  connection?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomCustomerEcomCustomersResponseGetCustomerSchema: Schema<EcomCustomerEcomCustomersResponseGetCustomer> =
  s.object<EcomCustomerEcomCustomersResponseGetCustomer>(
    {
      connectionid: s.optional(s.string()),
      externalid: s.optional(s.string()),
      email: s.optional(s.string()),
      totalRevenue: s.optional(s.string()),
      totalOrders: s.optional(s.string()),
      totalProducts: s.optional(s.string()),
      avgRevenuePerOrder: s.optional(s.string()),
      avgProductCategory: s.optional(s.string()),
      tstamp: s.optional(s.string()),
      acceptsMarketing: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksActiveCampaignApiV3EcommerceApiSchema)),
      id: s.optional(s.string()),
      connection: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
