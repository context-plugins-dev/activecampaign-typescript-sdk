import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { calendarWithUseridSchema, type CalendarWithUserid } from "./calendar-with-userid.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";

export type CalendarsResponseListAllCalendarFeeds = {
  calendars?: CalendarWithUserid[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calendarsResponseListAllCalendarFeedsSchema: Schema<CalendarsResponseListAllCalendarFeeds> =
  s.object<CalendarsResponseListAllCalendarFeeds>(
    {
      calendars: s.optional(s.array(s.lazy(() => calendarWithUseridSchema))),
      meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
