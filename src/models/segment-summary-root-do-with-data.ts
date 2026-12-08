import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { segmentSummaryDataDoSchema, type SegmentSummaryDataDo } from "./segment-summary-data-do.js";

export type SegmentSummaryRootDoWithData = {
  data?: SegmentSummaryDataDo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segmentSummaryRootDoWithDataSchema: Schema<SegmentSummaryRootDoWithData> =
  s.object<SegmentSummaryRootDoWithData>(
    {
      data: s.optional(s.array(s.lazy(() => segmentSummaryDataDoSchema))),
    },
    { additionalProperties: s.json() },
  );
