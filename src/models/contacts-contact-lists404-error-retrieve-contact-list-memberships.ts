import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsContactLists404ErrorRetrieveContactListMemberships = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactLists404ErrorRetrieveContactListMembershipsSchema: Schema<ContactsContactLists404ErrorRetrieveContactListMemberships> =
  s.object<ContactsContactLists404ErrorRetrieveContactListMemberships>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
