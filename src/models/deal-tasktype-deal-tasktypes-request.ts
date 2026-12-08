import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  StatusActiveCampaignApiV3DealsApi,
  statusActiveCampaignApiV3DealsApiSchema,
} from "./status-active-campaign-api-v3-deals-api.js";

export type DealTasktypeDealTasktypesRequest = {
  /** Deal task type's title. The title should be unique among deal task types. */
  title?: string;
  /** 0 - Active status, 1 - Disabled status @default StatusActiveCampaignApiV3DealsApi._0 */
  status?: StatusActiveCampaignApiV3DealsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTasktypeDealTasktypesRequestSchema: Schema<DealTasktypeDealTasktypesRequest> =
  s.object<DealTasktypeDealTasktypesRequest>(
    {
      title: s.optional(s.string()),
      status: s.defaulted(statusActiveCampaignApiV3DealsApiSchema, StatusActiveCampaignApiV3DealsApi._0),
    },
    { additionalProperties: s.json() },
  );
