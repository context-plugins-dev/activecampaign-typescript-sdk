import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksActiveCampaignApiV3AddressesApi = {
  addressGroup?: string;
  addressList?: string;
  forms?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksActiveCampaignApiV3AddressesApiSchema: Schema<LinksActiveCampaignApiV3AddressesApi> =
  s.object<LinksActiveCampaignApiV3AddressesApi>(
    {
      addressGroup: s.optional(s.string()),
      addressList: s.optional(s.string()),
      forms: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
