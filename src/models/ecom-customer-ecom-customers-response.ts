import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3EcommerceApiSchema,
  type LinksActiveCampaignApiV3EcommerceApi,
} from "./links-active-campaign-api-v3-ecommerce-api.js";

export type EcomCustomerEcomCustomersResponse = {
  connectionid?: string;
  externalid?: string;
  email?: string;
  links?: LinksActiveCampaignApiV3EcommerceApi;
  id?: string;
  connection?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomCustomerEcomCustomersResponseSchema: Schema<EcomCustomerEcomCustomersResponse> =
  s.object<EcomCustomerEcomCustomersResponse>(
    {
      connectionid: s.optional(s.string()),
      externalid: s.optional(s.string()),
      email: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksActiveCampaignApiV3EcommerceApiSchema)),
      id: s.optional(s.string()),
      connection: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
