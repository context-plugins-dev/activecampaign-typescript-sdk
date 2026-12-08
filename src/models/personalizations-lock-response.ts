import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PersonalizationsLockResponse = {
  success?: boolean;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const personalizationsLockResponseSchema: Schema<PersonalizationsLockResponse> =
  s.object<PersonalizationsLockResponse>(
    {
      success: s.optional(s.boolean()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
