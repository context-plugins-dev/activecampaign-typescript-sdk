import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventTrackingSchema, type EventTracking } from "./event-tracking.js";

export type EventTrackingRequest = {
  eventTracking?: EventTracking;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventTrackingRequestSchema: Schema<EventTrackingRequest> = s.object<EventTrackingRequest>(
  {
    eventTracking: s.optional(s.lazy(() => eventTrackingSchema)),
  },
  { additionalProperties: s.json() },
);
