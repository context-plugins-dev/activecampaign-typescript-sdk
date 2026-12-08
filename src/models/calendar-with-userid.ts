import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3CalendarsApiSchema,
  type LinksActiveCampaignApiV3CalendarsApi,
} from "./links-active-campaign-api-v3-calendars-api.js";

export type CalendarWithUserid = {
  userid?: string;
  title?: string;
  type?: string;
  token?: string;
  notification?: string;
  cdate?: string;
  mdate?: string;
  links?: LinksActiveCampaignApiV3CalendarsApi;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calendarWithUseridSchema: Schema<CalendarWithUserid> = s.object<CalendarWithUserid>(
  {
    userid: s.optional(s.string()),
    title: s.optional(s.string()),
    type: s.optional(s.string()),
    token: s.optional(s.string()),
    notification: s.optional(s.string()),
    cdate: s.optional(s.string()),
    mdate: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksActiveCampaignApiV3CalendarsApiSchema)),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
