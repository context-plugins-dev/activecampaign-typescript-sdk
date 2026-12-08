import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Data about local event sent by TrackCmp */
export type LocalEvent = {
  /** Email of the contact */
  email?: string;
  /** Time the event happened. */
  tstamp?: Date;
  /** Example: "{\"event\":\"__pagevisit\",\"url\":\"www.url.com\"}" */
  input?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localEventSchema: Schema<LocalEvent> = s.object<LocalEvent>(
  {
    email: s.optional(s.string()),
    tstamp: s.optional(s.dateTime()),
    input: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
