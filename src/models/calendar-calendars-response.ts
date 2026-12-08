import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3CalendarsApiSchema,
  type LinksActiveCampaignApiV3CalendarsApi,
} from "./links-active-campaign-api-v3-calendars-api.js";

export type CalendarCalendarsResponse = {
  title?: string;
  type?: string;
  userid?: string;
  /** @default 0 */
  notification?: number;
  cdate?: string;
  mdate?: string;
  token?: string;
  links?: LinksActiveCampaignApiV3CalendarsApi;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calendarCalendarsResponseSchema: Schema<CalendarCalendarsResponse> =
  s.object<CalendarCalendarsResponse>(
    {
      title: s.optional(s.string()),
      type: s.optional(s.string()),
      userid: s.optional(s.string()),
      notification: s.defaulted(s.int(), 0),
      cdate: s.optional(s.string()),
      mdate: s.optional(s.string()),
      token: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksActiveCampaignApiV3CalendarsApiSchema)),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
