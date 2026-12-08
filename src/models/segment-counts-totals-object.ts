import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SegmentCountsTotalsObject = {
  count?: number;
  /** Time that this last total count was requested to be updated */
  lastTotalUpdated?: Date;
  runId?: string;
  /** Time that this start time of the last run in UTC */
  runIdStart?: Date;
  /** Time that this end time of the last run in UTC */
  runIdEnd?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segmentCountsTotalsObjectSchema: Schema<SegmentCountsTotalsObject> =
  s.object<SegmentCountsTotalsObject>(
    {
      count: s.optional(s.float64()),
      lastTotalUpdated: s.optional(s.dateTime()),
      runId: s.optional(s.string()),
      runIdStart: s.optional(s.dateTime()),
      runIdEnd: s.optional(s.dateTime()),
      _keysMap: {
        lastTotalUpdated: "last_total_updated",
        runId: "run_id",
        runIdStart: "run_id_start",
        runIdEnd: "run_id_end",
      },
    },
    { additionalProperties: s.json() },
  );
