import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceActiveCampaignApiV3CustomObjectsApi = {
  type?: string;
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceActiveCampaignApiV3CustomObjectsApiSchema: Schema<SourceActiveCampaignApiV3CustomObjectsApi> =
  s.object<SourceActiveCampaignApiV3CustomObjectsApi>(
    {
      type: s.optional(s.string()),
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
