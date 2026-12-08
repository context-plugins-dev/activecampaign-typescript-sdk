import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailureReason = {
  /** @default 0 */
  contact?: number;
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failureReasonSchema: Schema<FailureReason> = s.object<FailureReason>(
  {
    contact: s.defaulted(s.int(), 0),
    failureReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
