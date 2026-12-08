import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskOutcomeSchema, type TaskOutcome } from "./task-outcome.js";

export type TasktypeOutcomeRelsResponse = {
  taskOutcome?: TaskOutcome;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tasktypeOutcomeRelsResponseSchema: Schema<TasktypeOutcomeRelsResponse> =
  s.object<TasktypeOutcomeRelsResponse>(
    {
      taskOutcome: s.optional(s.lazy(() => taskOutcomeSchema)),
    },
    { additionalProperties: s.json() },
  );
