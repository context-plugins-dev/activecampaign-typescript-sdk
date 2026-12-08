import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pageDoSchema, type PageDo } from "./page-do.js";

/**
 * Object representing the status and result of the match all request. Note that page number and
 * total count information refer to the results in the "matches" attribute.
 */
export type MatchAllAttributeDo = {
  /**
   * The runId of the match-all request. Use this value to poll for results or lookup results at a
   * later point in time. RunId results can be viewed for 90 days
   */
  runId: string;
  /** ISO 8601 datetime representing when the match-all request was made */
  runIdStart: Date;
  /**
   * ISO 8601 datetime representing when the match-all result-set was ready. If this date-time is
   * present and `is_ready` is `false`, then the match-all request has ran into an error and will
   * not finish; please try making a new match-all request or contacting support.
   */
  runIdEnd?: Date;
  /** True if the result-set is ready. False otherwise */
  isReady: boolean;
  /** One page of the result-set of Contact Id's */
  matches?: number[];
  segmentId: string;
  /**
   * ISO 8601 datetime representing when segment was last created or modified. This timestamp can be
   * used to look up the definition of the Segment at the time of the match-all request
   */
  segmentTimestamp?: Date;
  page?: PageDo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const matchAllAttributeDoProperties: s.Shape<MatchAllAttributeDo> = {
  runId: s.string(),
  runIdStart: s.dateTime(),
  runIdEnd: s.optional(s.dateTime()),
  isReady: s.boolean(),
  matches: s.optional(s.array(s.int())),
  segmentId: s.string(),
  segmentTimestamp: s.optional(s.dateTime()),
  page: s.optional(s.lazy(() => pageDoSchema)),
  _keysMap: {
    runId: "run_id",
    runIdStart: "run_id_start",
    runIdEnd: "run_id_end",
    isReady: "is_ready",
    segmentId: "segment_id",
    segmentTimestamp: "segment_timestamp",
  },
};

export const matchAllAttributeDoInternalSchema: Schema<MatchAllAttributeDo> = s.object<MatchAllAttributeDo>(
  matchAllAttributeDoProperties,
  { additionalProperties: s.json() },
);

export const matchAllAttributeDoSchema: Schema<MatchAllAttributeDo> = s.lazySchema(() =>
  s.object<MatchAllAttributeDo>(
    {
      ...matchAllAttributeDoProperties,
      matches: s.optional(s.array(s.int()).check(s.maxLength(10000))),
    },
    { additionalProperties: s.json() },
  ),
);
