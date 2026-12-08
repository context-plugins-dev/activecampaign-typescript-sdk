import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventTracking = {
  /** Whether event tracking should be enabled */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventTrackingSchema: Schema<EventTracking> = s.object<EventTracking>(
  {
    enabled: s.boolean(),
  },
  { additionalProperties: s.json() },
);
