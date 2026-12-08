import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetaActiveCampaignApiV3AddressesApi = {
  total?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaActiveCampaignApiV3AddressesApiSchema: Schema<MetaActiveCampaignApiV3AddressesApi> =
  s.object<MetaActiveCampaignApiV3AddressesApi>(
    {
      total: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
