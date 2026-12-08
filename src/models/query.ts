import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Query = {
  stmt?: string;
  /** @default 0 */
  time?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const querySchema: Schema<Query> = s.object<Query>(
  {
    stmt: s.optional(s.string()),
    time: s.defaulted(s.float64(), 0),
  },
  { additionalProperties: s.json() },
);
