import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealActiveCampaignApiV3DealsApiSchema,
  type DealActiveCampaignApiV3DealsApi,
} from "./deal-active-campaign-api-v3-deals-api.js";

export type DealsRequest = {
  deal: DealActiveCampaignApiV3DealsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealsRequestSchema: Schema<DealsRequest> = s.object<DealsRequest>(
  {
    deal: dealActiveCampaignApiV3DealsApiSchema,
  },
  { additionalProperties: s.json() },
);
