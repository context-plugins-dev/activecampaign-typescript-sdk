import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  campaignCampaignsResponseSchema,
  type CampaignCampaignsResponse,
} from "./campaign-campaigns-response.js";

export type CampaignsResponseRetrieveACampaign = {
  campaign?: CampaignCampaignsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignsResponseRetrieveACampaignSchema: Schema<CampaignsResponseRetrieveACampaign> =
  s.object<CampaignsResponseRetrieveACampaign>(
    {
      campaign: s.optional(s.lazy(() => campaignCampaignsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
