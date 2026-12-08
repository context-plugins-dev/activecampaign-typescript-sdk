import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  taskOutcomeWithUpdatedBySchema,
  type TaskOutcomeWithUpdatedBy,
} from "./task-outcome-with-updated-by.js";

export type TaskOutccomesResponse = {
  taskOutcome?: TaskOutcomeWithUpdatedBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskOutccomesResponseSchema: Schema<TaskOutccomesResponse> = s.object<TaskOutccomesResponse>(
  {
    taskOutcome: s.optional(s.lazy(() => taskOutcomeWithUpdatedBySchema)),
  },
  { additionalProperties: s.json() },
);
