import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorActiveCampaignApiV3TasksApiSchema,
  type ErrorActiveCampaignApiV3TasksApi,
} from "./error-active-campaign-api-v3-tasks-api.js";

export type TasktypeOutcomeRels422ErrorCreateATaskOutcome1 = {
  errors?: ErrorActiveCampaignApiV3TasksApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tasktypeOutcomeRels422ErrorCreateATaskOutcome1Schema: Schema<TasktypeOutcomeRels422ErrorCreateATaskOutcome1> =
  s.object<TasktypeOutcomeRels422ErrorCreateATaskOutcome1>(
    {
      errors: s.optional(s.array(s.lazy(() => errorActiveCampaignApiV3TasksApiSchema))),
    },
    { additionalProperties: s.json() },
  );
