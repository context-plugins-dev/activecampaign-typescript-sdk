import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  matchAllDataDoInternalSchema,
  matchAllDataDoSchema,
  type MatchAllDataDo,
} from "./match-all-data-do.js";

export type MatchAllResponseRootDo = {
  data?: MatchAllDataDo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const matchAllResponseRootDoProperties: s.Shape<MatchAllResponseRootDo> = {
  data: s.optional(s.array(s.lazy(() => matchAllDataDoInternalSchema))),
};

export const matchAllResponseRootDoInternalSchema: Schema<MatchAllResponseRootDo> =
  s.object<MatchAllResponseRootDo>(matchAllResponseRootDoProperties, { additionalProperties: s.json() });

export const matchAllResponseRootDoSchema: Schema<MatchAllResponseRootDo> = s.lazySchema(() =>
  s.object<MatchAllResponseRootDo>(
    {
      ...matchAllResponseRootDoProperties,
      data: s.optional(s.array(s.lazy(() => matchAllDataDoSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
