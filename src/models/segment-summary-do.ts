import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categorySegmentsSavedSegmentSummariesApiSchema,
  type CategorySegmentsSavedSegmentSummariesApi,
} from "./category-segments-saved-segment-summaries-api.js";
import {
  segmentSummaryCountsObjectContainingAllCountsSchema,
  type SegmentSummaryCountsObjectContainingAllCounts,
} from "./segment-summary-counts-object-containing-all-counts.js";

export type SegmentSummaryDo = {
  segmentId?: string;
  category?: CategorySegmentsSavedSegmentSummariesApi;
  /** Name of the audience segment */
  name?: string;
  counts?: SegmentSummaryCountsObjectContainingAllCounts;
  createdDate?: Date;
  updatedDate?: Date;
  lastUsedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segmentSummaryDoSchema: Schema<SegmentSummaryDo> = s.object<SegmentSummaryDo>(
  {
    segmentId: s.optional(s.string()),
    category: s.optional(s.lazy(() => categorySegmentsSavedSegmentSummariesApiSchema)),
    name: s.optional(s.string()),
    counts: s.optional(s.lazy(() => segmentSummaryCountsObjectContainingAllCountsSchema)),
    createdDate: s.optional(s.dateTime()),
    updatedDate: s.optional(s.dateTime()),
    lastUsedDate: s.optional(s.dateTime()),
    _keysMap: {
      segmentId: "segment_id",
      createdDate: "created_date",
      updatedDate: "updated_date",
      lastUsedDate: "last_used_date",
    },
  },
  { additionalProperties: s.json() },
);
