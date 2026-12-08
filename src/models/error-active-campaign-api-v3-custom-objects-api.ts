import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceActiveCampaignApiV3CustomObjectsApiSchema,
  type SourceActiveCampaignApiV3CustomObjectsApi,
} from "./source-active-campaign-api-v3-custom-objects-api.js";

export type ErrorActiveCampaignApiV3CustomObjectsApi = {
  title?: string;
  detail?: string;
  source?: SourceActiveCampaignApiV3CustomObjectsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorActiveCampaignApiV3CustomObjectsApiSchema: Schema<ErrorActiveCampaignApiV3CustomObjectsApi> =
  s.object<ErrorActiveCampaignApiV3CustomObjectsApi>(
    {
      title: s.optional(s.string()),
      detail: s.optional(s.string()),
      source: s.optional(s.lazy(() => sourceActiveCampaignApiV3CustomObjectsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
