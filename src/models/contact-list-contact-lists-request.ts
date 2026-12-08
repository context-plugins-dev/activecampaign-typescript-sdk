import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactListContactListsRequest = {
  /** ID of the list to subscribe the contact to */
  list: string;
  /** ID of the contact to subscribe to the list */
  contact: string;
  /**
   * Set to "1" to subscribe the contact to the list. Set to "2" to unsubscribe the contact from the
   * list. WARNING: If you change a status from unsubscribed to active, you can re-subscribe a
   * contact to a list from which they had manually unsubscribed.
   */
  status: string;
  /** Set to "4" when re-subscribing a contact to a list @default 0 */
  sourceid?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactListContactListsRequestSchema: Schema<ContactListContactListsRequest> =
  s.object<ContactListContactListsRequest>(
    {
      list: s.string(),
      contact: s.string(),
      status: s.string(),
      sourceid: s.defaulted(s.int(), 0),
    },
    { additionalProperties: s.json() },
  );
