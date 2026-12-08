import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DealTasktypeActiveCampaignApiV3TasksApi = {
  /** Deal task type's title. The title should be unique among deal task types. */
  title?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTasktypeActiveCampaignApiV3TasksApiSchema: Schema<DealTasktypeActiveCampaignApiV3TasksApi> =
  s.object<DealTasktypeActiveCampaignApiV3TasksApi>(
    {
      title: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
