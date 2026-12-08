import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dealDealsResponseSchema, type DealDealsResponse } from "./deal-deals-response.js";
import {
  metaActiveCampaignApiV3DealsApiSchema,
  type MetaActiveCampaignApiV3DealsApi,
} from "./meta-active-campaign-api-v3-deals-api.js";

export type DealsResponse = {
  deals?: DealDealsResponse[];
  meta?: MetaActiveCampaignApiV3DealsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealsResponseSchema: Schema<DealsResponse> = s.object<DealsResponse>(
  {
    deals: s.optional(s.array(s.lazy(() => dealDealsResponseSchema))),
    meta: s.optional(s.lazy(() => metaActiveCampaignApiV3DealsApiSchema)),
  },
  { additionalProperties: s.json() },
);
