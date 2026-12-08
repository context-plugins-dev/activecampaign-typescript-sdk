import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type ErrorActiveCampaignApiV3TasksApi = {
  title?: string;
  detail?: string;
  code?: string;
  error?: string;
  source?: Source;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorActiveCampaignApiV3TasksApiSchema: Schema<ErrorActiveCampaignApiV3TasksApi> =
  s.object<ErrorActiveCampaignApiV3TasksApi>(
    {
      title: s.optional(s.string()),
      detail: s.optional(s.string()),
      code: s.optional(s.string()),
      error: s.optional(s.string()),
      source: s.optional(s.lazy(() => sourceSchema)),
    },
    { additionalProperties: s.json() },
  );
