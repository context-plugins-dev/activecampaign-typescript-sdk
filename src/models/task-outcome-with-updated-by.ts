import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3TasksApiSchema,
  type LinksActiveCampaignApiV3TasksApi,
} from "./links-active-campaign-api-v3-tasks-api.js";

export type TaskOutcomeWithUpdatedBy = {
  title?: string;
  sentiment?: string;
  disabled?: string;
  createdBy?: string;
  updatedBy?: string;
  createdUtcTimestamp?: string;
  updatedUtcTimestamp?: string;
  links?: LinksActiveCampaignApiV3TasksApi;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskOutcomeWithUpdatedBySchema: Schema<TaskOutcomeWithUpdatedBy> =
  s.object<TaskOutcomeWithUpdatedBy>(
    {
      title: s.optional(s.string()),
      sentiment: s.optional(s.string()),
      disabled: s.optional(s.string()),
      createdBy: s.optional(s.string()),
      updatedBy: s.optional(s.string()),
      createdUtcTimestamp: s.optional(s.string()),
      updatedUtcTimestamp: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksActiveCampaignApiV3TasksApiSchema)),
      id: s.optional(s.string()),
      _keysMap: {
        createdBy: "created_by",
        updatedBy: "updated_by",
        createdUtcTimestamp: "created_utc_timestamp",
        updatedUtcTimestamp: "updated_utc_timestamp",
      },
    },
    { additionalProperties: s.json() },
  );
