import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  taskOutcomeTaskOutcomesResponseSchema,
  type TaskOutcomeTaskOutcomesResponse,
} from "./task-outcome-task-outcomes-response.js";

export type TaskOutcomesResponseRetrieveATaskOutcome = {
  taskOutcome?: TaskOutcomeTaskOutcomesResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskOutcomesResponseRetrieveATaskOutcomeSchema: Schema<TaskOutcomesResponseRetrieveATaskOutcome> =
  s.object<TaskOutcomesResponseRetrieveATaskOutcome>(
    {
      taskOutcome: s.optional(s.lazy(() => taskOutcomeTaskOutcomesResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
