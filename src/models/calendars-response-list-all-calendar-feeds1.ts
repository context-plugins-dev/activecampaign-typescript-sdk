import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { calendarWithUseridSchema, type CalendarWithUserid } from "./calendar-with-userid.js";

export type CalendarsResponseListAllCalendarFeeds1 = {
  calendar?: CalendarWithUserid;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calendarsResponseListAllCalendarFeeds1Schema: Schema<CalendarsResponseListAllCalendarFeeds1> =
  s.object<CalendarsResponseListAllCalendarFeeds1>(
    {
      calendar: s.optional(s.lazy(() => calendarWithUseridSchema)),
    },
    { additionalProperties: s.json() },
  );
