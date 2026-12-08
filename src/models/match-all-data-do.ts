import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  matchAllAttributeDoInternalSchema,
  matchAllAttributeDoSchema,
  type MatchAllAttributeDo,
} from "./match-all-attribute-do.js";
import { typeMatchAllDataDoSchema, type TypeMatchAllDataDo } from "./type-match-all-data-do.js";

export type MatchAllDataDo = {
  /**
   * Object representing the status and result of the match all request. Note that page number and
   * total count information refer to the results in the "matches" attribute.
   */
  attributes?: MatchAllAttributeDo;
  /** ID of the specific request */
  id?: string;
  type?: TypeMatchAllDataDo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const matchAllDataDoProperties: s.Shape<MatchAllDataDo> = {
  attributes: s.optional(s.lazy(() => matchAllAttributeDoInternalSchema)),
  id: s.optional(s.string()),
  type: s.optional(s.lazy(() => typeMatchAllDataDoSchema)),
};

export const matchAllDataDoInternalSchema: Schema<MatchAllDataDo> = s.object<MatchAllDataDo>(
  matchAllDataDoProperties,
  { additionalProperties: s.json() },
);

export const matchAllDataDoSchema: Schema<MatchAllDataDo> = s.lazySchema(() =>
  s.object<MatchAllDataDo>(
    {
      ...matchAllDataDoProperties,
      attributes: s.optional(s.lazy(() => matchAllAttributeDoSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
