import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CalendarCalendarsRequest = {
  /** Title of the calendar feed */
  title?: string;
  /** Possible Values: 'All', 'Deals', or 'Contacts' */
  type?: string;
  /** Whether or not this calendar has notifications */
  notification?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calendarCalendarsRequestSchema: Schema<CalendarCalendarsRequest> =
  s.object<CalendarCalendarsRequest>(
    {
      title: s.optional(s.string()),
      type: s.optional(s.string()),
      notification: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
