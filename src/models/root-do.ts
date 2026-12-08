import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailDoSchema, type ErrorDetailDo } from "./error-detail-do.js";
import { segmentDataDoInternalSchema, segmentDataDoSchema, type SegmentDataDo } from "./segment-data-do.js";

export type RootDo = {
  data?: SegmentDataDo[];
  errors?: ErrorDetailDo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const rootDoProperties: s.Shape<RootDo> = {
  data: s.optional(s.array(s.lazy(() => segmentDataDoInternalSchema))),
  errors: s.optional(s.array(s.lazy(() => errorDetailDoSchema))),
};

export const rootDoInternalSchema: Schema<RootDo> = s.object<RootDo>(rootDoProperties, {
  additionalProperties: s.json(),
});

export const rootDoSchema: Schema<RootDo> = s.lazySchema(() =>
  s.object<RootDo>(
    {
      ...rootDoProperties,
      data: s.optional(s.array(s.lazy(() => segmentDataDoSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
