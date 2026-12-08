import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SmsBroadcastsMetricsRequest = {
  ids?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smsBroadcastsMetricsRequestSchema: Schema<SmsBroadcastsMetricsRequest> =
  s.object<SmsBroadcastsMetricsRequest>(
    {
      ids: s.optional(s.array(s.int())),
    },
    { additionalProperties: s.json() },
  );
