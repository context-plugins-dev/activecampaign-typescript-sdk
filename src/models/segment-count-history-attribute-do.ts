import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Object that summarises the results of a segment's evaluation request */
export type SegmentCountHistoryAttributeDo = {
  /** ISO 8601 datetime representing when the when the result count wos recorded */
  timestamp: Date;
  segmentId: string;
  /**
   * A hash of the segment's logic. A changes in the hash over time indicate when the segment was
   * modified
   */
  segmentHash: string;
  /** A unique value that identifies a segment's evaluation request */
  runId: string;
  /** The number of matches found for this segment's evaluation request */
  resultCount: number;
  /**
   * The number of matches found for this segment's evaluation request AND are subscribed to at
   * least one list
   */
  activeResultCount?: number;
  /** if the current count is being updated, this is the runid that update is waiting on */
  countUpdatingWithRunid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segmentCountHistoryAttributeDoSchema: Schema<SegmentCountHistoryAttributeDo> =
  s.object<SegmentCountHistoryAttributeDo>(
    {
      timestamp: s.dateTime(),
      segmentId: s.string(),
      segmentHash: s.string(),
      runId: s.string(),
      resultCount: s.float64(),
      activeResultCount: s.optional(s.float64()),
      countUpdatingWithRunid: s.optional(s.string()),
      _keysMap: {
        segmentId: "segment_id",
        segmentHash: "segment_hash",
        runId: "run_id",
        resultCount: "result_count",
        activeResultCount: "active_result_count",
        countUpdatingWithRunid: "count_updating_with_runid",
      },
    },
    { additionalProperties: s.json() },
  );
