import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchDataDoSchema, type MatchDataDo } from "./match-data-do.js";

export type MatchResponseRootDo = {
  data?: MatchDataDo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchResponseRootDoSchema: Schema<MatchResponseRootDo> = s.object<MatchResponseRootDo>(
  {
    data: s.optional(s.array(s.lazy(() => matchDataDoSchema))),
  },
  { additionalProperties: s.json() },
);
