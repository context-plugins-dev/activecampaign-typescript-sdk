import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ByTime = {
  stmt?: string;
  /** @default 0 */
  time?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const byTimeSchema: Schema<ByTime> = s.object<ByTime>(
  {
    stmt: s.optional(s.string()),
    time: s.defaulted(s.float64(), 0),
  },
  { additionalProperties: s.json() },
);
