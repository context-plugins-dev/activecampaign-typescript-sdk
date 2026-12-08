import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventTrackingEvent = {
  /** The name of the event */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventTrackingEventSchema: Schema<EventTrackingEvent> = s.object<EventTrackingEvent>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
