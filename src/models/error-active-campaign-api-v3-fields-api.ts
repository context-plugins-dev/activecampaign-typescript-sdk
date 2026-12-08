import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorActiveCampaignApiV3FieldsApi = {
  title?: string;
  detail?: string;
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorActiveCampaignApiV3FieldsApiSchema: Schema<ErrorActiveCampaignApiV3FieldsApi> =
  s.object<ErrorActiveCampaignApiV3FieldsApi>(
    {
      title: s.optional(s.string()),
      detail: s.optional(s.string()),
      code: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
