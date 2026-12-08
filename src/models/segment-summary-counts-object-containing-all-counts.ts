import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  segmentCountsTotalsObjectSchema,
  type SegmentCountsTotalsObject,
} from "./segment-counts-totals-object.js";

export type SegmentSummaryCountsObjectContainingAllCounts = {
  lastTotal?: SegmentCountsTotalsObject;
  lastActiveTotal?: SegmentCountsTotalsObject;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segmentSummaryCountsObjectContainingAllCountsSchema: Schema<SegmentSummaryCountsObjectContainingAllCounts> =
  s.object<SegmentSummaryCountsObjectContainingAllCounts>(
    {
      lastTotal: s.optional(s.lazy(() => segmentCountsTotalsObjectSchema)),
      lastActiveTotal: s.optional(s.lazy(() => segmentCountsTotalsObjectSchema)),
      _keysMap: {
        lastTotal: "last_total",
        lastActiveTotal: "last_active_total",
      },
    },
    { additionalProperties: s.json() },
  );
