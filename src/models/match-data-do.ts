import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchAttributeDoSchema, type MatchAttributeDo } from "./match-attribute-do.js";
import {
  typeSegmentsMatchOneApiSchema,
  type TypeSegmentsMatchOneApi,
} from "./type-segments-match-one-api.js";

export type MatchDataDo = {
  attributes?: MatchAttributeDo;
  /** Id that identifies the request. Consists of SegmentId + ContactId */
  id?: string;
  type?: TypeSegmentsMatchOneApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchDataDoSchema: Schema<MatchDataDo> = s.object<MatchDataDo>(
  {
    attributes: s.optional(s.lazy(() => matchAttributeDoSchema)),
    id: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeSegmentsMatchOneApiSchema)),
  },
  { additionalProperties: s.json() },
);
