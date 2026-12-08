import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { segmentDataDoInternalSchema, segmentDataDoSchema, type SegmentDataDo } from "./segment-data-do.js";

export type RootSuccessDo = {
  data?: SegmentDataDo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const rootSuccessDoProperties: s.Shape<RootSuccessDo> = {
  data: s.optional(s.array(s.lazy(() => segmentDataDoInternalSchema))),
};

export const rootSuccessDoInternalSchema: Schema<RootSuccessDo> = s.object<RootSuccessDo>(
  rootSuccessDoProperties,
  { additionalProperties: s.json() },
);

export const rootSuccessDoSchema: Schema<RootSuccessDo> = s.lazySchema(() =>
  s.object<RootSuccessDo>(
    {
      ...rootSuccessDoProperties,
      data: s.optional(s.array(s.lazy(() => segmentDataDoSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
