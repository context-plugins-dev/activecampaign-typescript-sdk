import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventTrackingEventEventTrackingEventsResponse = {
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventTrackingEventEventTrackingEventsResponseSchema: Schema<EventTrackingEventEventTrackingEventsResponse> =
  s.object<EventTrackingEventEventTrackingEventsResponse>(
    {
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
