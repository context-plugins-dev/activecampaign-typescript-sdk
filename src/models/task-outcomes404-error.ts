import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskOutcomes404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskOutcomes404ErrorSchema: Schema<TaskOutcomes404Error> = s.object<TaskOutcomes404Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
