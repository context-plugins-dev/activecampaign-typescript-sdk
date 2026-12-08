import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksActiveCampaignApiV3CalendarsApi = {
  calendarRels?: string;
  calendarUsers?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksActiveCampaignApiV3CalendarsApiSchema: Schema<LinksActiveCampaignApiV3CalendarsApi> =
  s.object<LinksActiveCampaignApiV3CalendarsApi>(
    {
      calendarRels: s.optional(s.string()),
      calendarUsers: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
