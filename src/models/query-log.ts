import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { byTimeSchema, type ByTime } from "./by-time.js";
import { querySchema, type Query } from "./query.js";

export type QueryLog = {
  queries?: Query[];
  byTime?: ByTime[];
  /** @default 0 */
  total?: number;
  mode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryLogSchema: Schema<QueryLog> = s.object<QueryLog>(
  {
    queries: s.optional(s.array(s.lazy(() => querySchema))),
    byTime: s.optional(s.array(s.lazy(() => byTimeSchema))),
    total: s.defaulted(s.float64(), 0),
    mode: s.optional(s.string()),
    _keysMap: {
      byTime: "by_time",
    },
  },
  { additionalProperties: s.json() },
);
