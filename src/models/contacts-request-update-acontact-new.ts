import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactContactsRequestSchema, type ContactContactsRequest } from "./contact-contacts-request.js";

export type ContactsRequestUpdateAContactNew = {
  contact?: ContactContactsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsRequestUpdateAContactNewSchema: Schema<ContactsRequestUpdateAContactNew> =
  s.object<ContactsRequestUpdateAContactNew>(
    {
      contact: s.optional(s.lazy(() => contactContactsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
