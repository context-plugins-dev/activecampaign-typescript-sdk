import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventTrackingEventEventTrackingEventsResponseSchema,
  type EventTrackingEventEventTrackingEventsResponse,
} from "./event-tracking-event-event-tracking-events-response.js";

export type EventTrackingEventsResponse = {
  eventTrackingEvent?: EventTrackingEventEventTrackingEventsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventTrackingEventsResponseSchema: Schema<EventTrackingEventsResponse> =
  s.object<EventTrackingEventsResponse>(
    {
      eventTrackingEvent: s.optional(s.lazy(() => eventTrackingEventEventTrackingEventsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
