import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  arrayActiveCampaignApiV3DealsApiSchema,
  type ArrayActiveCampaignApiV3DealsApi,
} from "./array-active-campaign-api-v3-deals-api.js";

export type DealCustomFieldDataBulkCreateRequest = {
  array?: ArrayActiveCampaignApiV3DealsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealCustomFieldDataBulkCreateRequestSchema: Schema<DealCustomFieldDataBulkCreateRequest> =
  s.object<DealCustomFieldDataBulkCreateRequest>(
    {
      array: s.optional(s.lazy(() => arrayActiveCampaignApiV3DealsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
