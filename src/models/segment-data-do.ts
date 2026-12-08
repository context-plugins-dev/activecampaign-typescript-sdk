import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { segmentDoInternalSchema, segmentDoSchema, type SegmentDo } from "./segment-do.js";

export type SegmentDataDo = {
  attributes?: SegmentDo;
  id?: string;
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const segmentDataDoProperties: s.Shape<SegmentDataDo> = {
  attributes: s.optional(s.lazy(() => segmentDoInternalSchema)),
  id: s.optional(s.string()),
  type: s.optional(s.string()),
};

export const segmentDataDoInternalSchema: Schema<SegmentDataDo> = s.object<SegmentDataDo>(
  segmentDataDoProperties,
  { additionalProperties: s.json() },
);

export const segmentDataDoSchema: Schema<SegmentDataDo> = s.lazySchema(() =>
  s.object<SegmentDataDo>(
    {
      ...segmentDataDoProperties,
      attributes: s.optional(s.lazy(() => segmentDoSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
