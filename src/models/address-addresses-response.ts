import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3AddressesApiSchema,
  type LinksActiveCampaignApiV3AddressesApi,
} from "./links-active-campaign-api-v3-addresses-api.js";

export type AddressAddressesResponse = {
  companyName?: string;
  address1?: string;
  /** @default 0 */
  country?: number;
  links?: LinksActiveCampaignApiV3AddressesApi;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressAddressesResponseSchema: Schema<AddressAddressesResponse> =
  s.object<AddressAddressesResponse>(
    {
      companyName: s.optional(s.string()),
      address1: s.optional(s.string()),
      country: s.defaulted(s.int(), 0),
      links: s.optional(s.lazy(() => linksActiveCampaignApiV3AddressesApiSchema)),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
