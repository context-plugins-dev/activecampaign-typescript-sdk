import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskOutccomes404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskOutccomes404ErrorSchema: Schema<TaskOutccomes404Error> = s.object<TaskOutccomes404Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
