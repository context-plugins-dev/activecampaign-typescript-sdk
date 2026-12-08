import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  calendarCalendarsRequestSchema,
  type CalendarCalendarsRequest,
} from "./calendar-calendars-request.js";

export type CalendarsRequestUpdateACalendarFeed = {
  calendar?: CalendarCalendarsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calendarsRequestUpdateACalendarFeedSchema: Schema<CalendarsRequestUpdateACalendarFeed> =
  s.object<CalendarsRequestUpdateACalendarFeed>(
    {
      calendar: s.optional(s.lazy(() => calendarCalendarsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
