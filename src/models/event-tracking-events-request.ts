import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventTrackingEventSchema, type EventTrackingEvent } from "./event-tracking-event.js";

export type EventTrackingEventsRequest = {
  eventTrackingEvent?: EventTrackingEvent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventTrackingEventsRequestSchema: Schema<EventTrackingEventsRequest> =
  s.object<EventTrackingEventsRequest>(
    {
      eventTrackingEvent: s.optional(s.lazy(() => eventTrackingEventSchema)),
    },
    { additionalProperties: s.json() },
  );
