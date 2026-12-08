import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusActiveCampaignApiV3DealsApiSchema,
  type StatusActiveCampaignApiV3DealsApi,
} from "./status-active-campaign-api-v3-deals-api.js";

export type DealTasktype = {
  /** Deal task type's title. The title should be unique among deal task types. */
  title: string;
  /** 0 - Active status, 1 - Disabled status */
  status?: StatusActiveCampaignApiV3DealsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTasktypeSchema: Schema<DealTasktype> = s.object<DealTasktype>(
  {
    title: s.string(),
    status: s.optional(s.lazy(() => statusActiveCampaignApiV3DealsApiSchema)),
  },
  { additionalProperties: s.json() },
);
