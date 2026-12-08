import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  contactsResponseListAllContactsWithScoreValuesSchema,
  type ContactsResponseListAllContactsWithScoreValues,
} from "../contacts-response-list-all-contacts-with-score-values.js";
import {
  contactsResponseListAllContactsSchema,
  type ContactsResponseListAllContacts,
} from "../contacts-response-list-all-contacts.js";

export type ContactsResponseListAllContactsOneOf =
  | ContactsResponseListAllContacts
  | ContactsResponseListAllContactsWithScoreValues;

export const contactsResponseListAllContactsOneOfSchema: Schema<ContactsResponseListAllContactsOneOf> =
  s.of<ContactsResponseListAllContactsOneOf>(
    s.union([
      s.lazy(() => contactsResponseListAllContactsSchema),
      s.lazy(() => contactsResponseListAllContactsWithScoreValuesSchema),
    ]),
  );
