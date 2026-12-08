import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskOutccomes404ErrorDeleteATaskOutcome = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskOutccomes404ErrorDeleteATaskOutcomeSchema: Schema<TaskOutccomes404ErrorDeleteATaskOutcome> =
  s.object<TaskOutccomes404ErrorDeleteATaskOutcome>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
