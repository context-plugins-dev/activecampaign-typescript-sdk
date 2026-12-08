import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OtherError = {
  /** @default 0 */
  success?: number;
  message?: string;
  failureReasons?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const otherErrorSchema: Schema<OtherError> = s.object<OtherError>(
  {
    success: s.defaulted(s.int(), 0),
    message: s.optional(s.string()),
    failureReasons: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
