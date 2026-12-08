import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  calendarCalendarsResponseSchema,
  type CalendarCalendarsResponse,
} from "./calendar-calendars-response.js";

export type CalendarsResponse = {
  calendar?: CalendarCalendarsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calendarsResponseSchema: Schema<CalendarsResponse> = s.object<CalendarsResponse>(
  {
    calendar: s.optional(s.lazy(() => calendarCalendarsResponseSchema)),
  },
  { additionalProperties: s.json() },
);
