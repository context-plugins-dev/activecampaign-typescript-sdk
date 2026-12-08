import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksActiveCampaignApiV3TasksApi = {
  tasktypeOutcomeRels?: string;
  dealTasks?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksActiveCampaignApiV3TasksApiSchema: Schema<LinksActiveCampaignApiV3TasksApi> =
  s.object<LinksActiveCampaignApiV3TasksApi>(
    {
      tasktypeOutcomeRels: s.optional(s.string()),
      dealTasks: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
