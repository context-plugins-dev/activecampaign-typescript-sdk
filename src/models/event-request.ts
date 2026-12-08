import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventRequest = {
  /**
   * This value is unique to your ActiveCampaign account and can be found named "Event Key" on
   * "Website" -> "Site Tracking" (scroll down to Event tracking) inside your ActiveCampaign
   * account.
   */
  key: string;
  /** The name of the event you wish to track. (Max of 32 Characters) */
  event: string;
  /** A value you wish to store for the event. */
  eventdata?: string;
  /**
   * This value is unique to your ActiveCampaign account and can be found named "actid" on "Website"
   * -> "Site Tracking" (scroll down to Event tracking) API.
   */
  actid: string;
  /**
   * The json-encoded email address of the contact you wish to track this event for.
   * {"email":"visitor@example.com"})
   */
  visit: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventRequestSchema: Schema<EventRequest> = s.object<EventRequest>(
  {
    key: s.string(),
    event: s.string(),
    eventdata: s.optional(s.string()),
    actid: s.string(),
    visit: s.string(),
  },
  { additionalProperties: s.json() },
);
