import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  taskOutcomeWithUpdatedBySchema,
  type TaskOutcomeWithUpdatedBy,
} from "./task-outcome-with-updated-by.js";

export type TasktypeOutcomeRelsResponseUpdateATaskOutcome1 = {
  taskOutcome?: TaskOutcomeWithUpdatedBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tasktypeOutcomeRelsResponseUpdateATaskOutcome1Schema: Schema<TasktypeOutcomeRelsResponseUpdateATaskOutcome1> =
  s.object<TasktypeOutcomeRelsResponseUpdateATaskOutcome1>(
    {
      taskOutcome: s.optional(s.lazy(() => taskOutcomeWithUpdatedBySchema)),
    },
    { additionalProperties: s.json() },
  );
