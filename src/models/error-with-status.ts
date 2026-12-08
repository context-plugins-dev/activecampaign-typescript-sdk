import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorWithStatus = {
  /** @default 0 */
  status?: number;
  title?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorWithStatusSchema: Schema<ErrorWithStatus> = s.object<ErrorWithStatus>(
  {
    status: s.defaulted(s.int(), 0),
    title: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
