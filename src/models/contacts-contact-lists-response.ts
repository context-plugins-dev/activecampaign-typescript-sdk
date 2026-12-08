import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactListContactsContactListsResponseSchema,
  type ContactListContactsContactListsResponse,
} from "./contact-list-contacts-contact-lists-response.js";

export type ContactsContactListsResponse = {
  contactLists?: ContactListContactsContactListsResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactListsResponseSchema: Schema<ContactsContactListsResponse> =
  s.object<ContactsContactListsResponse>(
    {
      contactLists: s.optional(s.array(s.lazy(() => contactListContactsContactListsResponseSchema))),
    },
    { additionalProperties: s.json() },
  );
