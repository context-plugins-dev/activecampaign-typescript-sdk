import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorWithDetailWithoutStatus = {
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorWithDetailWithoutStatusSchema: Schema<ErrorWithDetailWithoutStatus> =
  s.object<ErrorWithDetailWithoutStatus>(
    {
      detail: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
