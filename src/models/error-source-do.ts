import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorSourceDo = {
  pointer?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorSourceDoSchema: Schema<ErrorSourceDo> = s.object<ErrorSourceDo>(
  {
    pointer: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
