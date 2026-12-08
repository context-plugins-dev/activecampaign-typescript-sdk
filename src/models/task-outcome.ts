import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3TasksApiSchema,
  type LinksActiveCampaignApiV3TasksApi,
} from "./links-active-campaign-api-v3-tasks-api.js";

export type TaskOutcome = {
  title?: string;
  sentiment?: string;
  createdBy?: string;
  disabled?: string;
  links?: LinksActiveCampaignApiV3TasksApi;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskOutcomeSchema: Schema<TaskOutcome> = s.object<TaskOutcome>(
  {
    title: s.optional(s.string()),
    sentiment: s.optional(s.string()),
    createdBy: s.optional(s.string()),
    disabled: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksActiveCampaignApiV3TasksApiSchema)),
    id: s.optional(s.string()),
    _keysMap: {
      createdBy: "created_by",
    },
  },
  { additionalProperties: s.json() },
);
