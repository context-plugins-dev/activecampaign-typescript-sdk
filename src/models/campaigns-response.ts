import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { campaignSchema, type Campaign } from "./campaign.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";

export type CampaignsResponse = {
  campaigns?: Campaign[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignsResponseSchema: Schema<CampaignsResponse> = s.object<CampaignsResponse>(
  {
    campaigns: s.optional(s.array(s.lazy(() => campaignSchema))),
    meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
  },
  { additionalProperties: s.json() },
);
