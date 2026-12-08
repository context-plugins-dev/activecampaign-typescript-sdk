import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressWithCompanyNameSchema, type AddressWithCompanyName } from "./address-with-company-name.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";

export type AddressesResponseListAllAddresses = {
  addresses?: AddressWithCompanyName[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressesResponseListAllAddressesSchema: Schema<AddressesResponseListAllAddresses> =
  s.object<AddressesResponseListAllAddresses>(
    {
      addresses: s.optional(s.array(s.lazy(() => addressWithCompanyNameSchema))),
      meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
