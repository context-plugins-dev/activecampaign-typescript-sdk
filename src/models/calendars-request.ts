import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { calendarSchema, type Calendar } from "./calendar.js";

export type CalendarsRequest = {
  calendar?: Calendar;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calendarsRequestSchema: Schema<CalendarsRequest> = s.object<CalendarsRequest>(
  {
    calendar: s.optional(s.lazy(() => calendarSchema)),
  },
  { additionalProperties: s.json() },
);
