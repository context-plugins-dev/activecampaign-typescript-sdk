import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SmsBroadcastsMetricsSnapshotRequest = {
  ids?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smsBroadcastsMetricsSnapshotRequestSchema: Schema<SmsBroadcastsMetricsSnapshotRequest> =
  s.object<SmsBroadcastsMetricsSnapshotRequest>(
    {
      ids: s.optional(s.array(s.int())),
    },
    { additionalProperties: s.json() },
  );
