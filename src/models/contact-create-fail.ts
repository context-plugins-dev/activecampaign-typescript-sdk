import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureReasonSchema, type FailureReason } from "./failure-reason.js";

export type ContactCreateFail = {
  /** @default 0 */
  success?: number;
  message?: string;
  failureReasons?: FailureReason[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactCreateFailSchema: Schema<ContactCreateFail> = s.object<ContactCreateFail>(
  {
    success: s.defaulted(s.int(), 0),
    message: s.optional(s.string()),
    failureReasons: s.optional(s.array(s.lazy(() => failureReasonSchema))),
  },
  { additionalProperties: s.json() },
);
