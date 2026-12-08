import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealTasktypeActiveCampaignApiV3TasksApiSchema,
  type DealTasktypeActiveCampaignApiV3TasksApi,
} from "./deal-tasktype-active-campaign-api-v3-tasks-api.js";

export type TasktypeOutcomeRelsRequestUpdateATaskOutcome1 = {
  dealTasktype?: DealTasktypeActiveCampaignApiV3TasksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tasktypeOutcomeRelsRequestUpdateATaskOutcome1Schema: Schema<TasktypeOutcomeRelsRequestUpdateATaskOutcome1> =
  s.object<TasktypeOutcomeRelsRequestUpdateATaskOutcome1>(
    {
      dealTasktype: s.optional(s.lazy(() => dealTasktypeActiveCampaignApiV3TasksApiSchema)),
    },
    { additionalProperties: s.json() },
  );
