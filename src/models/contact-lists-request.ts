import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactListContactListsRequestSchema,
  type ContactListContactListsRequest,
} from "./contact-list-contact-lists-request.js";

export type ContactListsRequest = {
  contactList?: ContactListContactListsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactListsRequestSchema: Schema<ContactListsRequest> = s.object<ContactListsRequest>(
  {
    contactList: s.optional(s.lazy(() => contactListContactListsRequestSchema)),
  },
  { additionalProperties: s.json() },
);
