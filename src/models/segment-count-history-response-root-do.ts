import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailDoSchema, type ErrorDetailDo } from "./error-detail-do.js";
import {
  segmentCountHistoryDataDoSchema,
  type SegmentCountHistoryDataDo,
} from "./segment-count-history-data-do.js";

export type SegmentCountHistoryResponseRootDo = {
  data?: SegmentCountHistoryDataDo[];
  errors?: ErrorDetailDo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segmentCountHistoryResponseRootDoSchema: Schema<SegmentCountHistoryResponseRootDo> =
  s.object<SegmentCountHistoryResponseRootDo>(
    {
      data: s.optional(s.array(s.lazy(() => segmentCountHistoryDataDoSchema))),
      errors: s.optional(s.array(s.lazy(() => errorDetailDoSchema))),
    },
    { additionalProperties: s.json() },
  );
