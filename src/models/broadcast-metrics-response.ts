import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { broadcastMetricsSchema, type BroadcastMetrics } from "./broadcast-metrics.js";

export type BroadcastMetricsResponse = {
  metrics?: BroadcastMetrics[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const broadcastMetricsResponseSchema: Schema<BroadcastMetricsResponse> =
  s.object<BroadcastMetricsResponse>(
    {
      metrics: s.optional(s.array(s.lazy(() => broadcastMetricsSchema))),
    },
    { additionalProperties: s.json() },
  );
