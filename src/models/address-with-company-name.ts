import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3AddressesApiSchema,
  type LinksActiveCampaignApiV3AddressesApi,
} from "./links-active-campaign-api-v3-addresses-api.js";

export type AddressWithCompanyName = {
  companyName?: string;
  address1?: string;
  address2?: string;
  city?: string;
  state?: string;
  district?: string;
  zip?: string;
  country?: string;
  allgroup?: string;
  isDefault?: string;
  links?: LinksActiveCampaignApiV3AddressesApi;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressWithCompanyNameSchema: Schema<AddressWithCompanyName> = s.object<AddressWithCompanyName>(
  {
    companyName: s.optional(s.string()),
    address1: s.optional(s.string()),
    address2: s.optional(s.string()),
    city: s.optional(s.string()),
    state: s.optional(s.string()),
    district: s.optional(s.string()),
    zip: s.optional(s.string()),
    country: s.optional(s.string()),
    allgroup: s.optional(s.string()),
    isDefault: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksActiveCampaignApiV3AddressesApiSchema)),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
