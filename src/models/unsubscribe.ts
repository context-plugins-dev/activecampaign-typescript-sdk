import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Unsubscribe = {
  /**
   * The ID of the list to subscribe the contact to or unsubscribe the contact from. Lists must be
   * referenced by the ID that ActiveCampaign assigns to them. You can find the list ID by clicking
   * the list in your ActiveCampaign account then viewing the URL bar. It will look something like
   * this: /app/contacts/?listid=19&status=1 You can also retrieve the ID number for a list by using
   * the "Retrieve all lists" API call.
   */
  listid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unsubscribeSchema: Schema<Unsubscribe> = s.object<Unsubscribe>(
  {
    listid: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
