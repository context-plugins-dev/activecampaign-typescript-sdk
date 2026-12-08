import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type List = {
  /** Name of the list to create */
  name: string;
  /** URL-safe list name. Example: 'list-name-sample' */
  stringid: string;
  /** The website URL this list is for. */
  senderUrl: string;
  /** A reminder for your contacts as to why they are on this list and you are messaging them. */
  senderReminder: string;
  /**
   * Boolean value indicating whether or not to send the last sent campaign to this list to a new
   * subscriber upon subscribing. 1 = yes, 0 = no
   *
   * @default false
   */
  sendLastBroadcast?: boolean;
  /** Comma-separated list of email addresses to send a copy of all mailings to upon send */
  carboncopy?: string;
  /** Comma-separated list of email addresses to notify when a new subscriber joins this list. */
  subscriptionNotify?: string;
  /**
   * Comma-separated list of email addresses to notify when a subscriber unsubscribes from this
   * list.
   */
  unsubscriptionNotify?: string;
  /**
   * User Id of the list owner. A list owner is able to control campaign branding. A property of
   * list.userid also exists on this object; both properties map to the same list owner field and
   * are being maintained in the response object for backward compatibility. If you post values for
   * both list.user and list.userid, the value of list.user will be used.
   */
  user?: number;
  /** Type of channel for the list. Possible values are `email` or `sms`. @default "email" */
  channel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSchema: Schema<List> = s.object<List>(
  {
    name: s.string(),
    stringid: s.string(),
    senderUrl: s.string(),
    senderReminder: s.string(),
    sendLastBroadcast: s.defaulted(s.boolean(), false),
    carboncopy: s.optional(s.string()),
    subscriptionNotify: s.optional(s.string()),
    unsubscriptionNotify: s.optional(s.string()),
    user: s.optional(s.int()),
    channel: s.defaulted(s.string(), "email"),
    _keysMap: {
      senderUrl: "sender_url",
      senderReminder: "sender_reminder",
      sendLastBroadcast: "send_last_broadcast",
      subscriptionNotify: "subscription_notify",
      unsubscriptionNotify: "unsubscription_notify",
    },
  },
  { additionalProperties: s.json() },
);
