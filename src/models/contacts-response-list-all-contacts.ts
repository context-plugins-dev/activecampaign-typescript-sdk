import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactContactsResponseListAllContactsSchema,
  type ContactContactsResponseListAllContacts,
} from "./contact-contacts-response-list-all-contacts.js";
import {
  metaActiveCampaignApiV3ContactsApiSchema,
  type MetaActiveCampaignApiV3ContactsApi,
} from "./meta-active-campaign-api-v3-contacts-api.js";

export type ContactsResponseListAllContacts = {
  contacts?: ContactContactsResponseListAllContacts[];
  meta?: MetaActiveCampaignApiV3ContactsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsResponseListAllContactsSchema: Schema<ContactsResponseListAllContacts> =
  s.object<ContactsResponseListAllContacts>(
    {
      contacts: s.optional(s.array(s.lazy(() => contactContactsResponseListAllContactsSchema))),
      meta: s.optional(s.lazy(() => metaActiveCampaignApiV3ContactsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
