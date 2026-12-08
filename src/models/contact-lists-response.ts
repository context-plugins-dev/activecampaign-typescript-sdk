import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactContactListsResponseSchema,
  type ContactContactListsResponse,
} from "./contact-contact-lists-response.js";
import {
  contactListContactListsResponseSchema,
  type ContactListContactListsResponse,
} from "./contact-list-contact-lists-response.js";

export type ContactListsResponse = {
  contacts?: ContactContactListsResponse[];
  contactList?: ContactListContactListsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactListsResponseSchema: Schema<ContactListsResponse> = s.object<ContactListsResponse>(
  {
    contacts: s.optional(s.array(s.lazy(() => contactContactListsResponseSchema))),
    contactList: s.optional(s.lazy(() => contactListContactListsResponseSchema)),
  },
  { additionalProperties: s.json() },
);
