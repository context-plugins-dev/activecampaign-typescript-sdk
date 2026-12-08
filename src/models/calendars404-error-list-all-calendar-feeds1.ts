import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Calendars404ErrorListAllCalendarFeeds1 = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calendars404ErrorListAllCalendarFeeds1Schema: Schema<Calendars404ErrorListAllCalendarFeeds1> =
  s.object<Calendars404ErrorListAllCalendarFeeds1>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
