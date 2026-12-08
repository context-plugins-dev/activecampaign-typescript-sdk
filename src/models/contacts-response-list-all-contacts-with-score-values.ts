import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactContactsResponseListAllContactsWithScoreValuesSchema,
  type ContactContactsResponseListAllContactsWithScoreValues,
} from "./contact-contacts-response-list-all-contacts-with-score-values.js";
import { metaContactsResponseSchema, type MetaContactsResponse } from "./meta-contacts-response.js";

export type ContactsResponseListAllContactsWithScoreValues = {
  scoreValues?: unknown[];
  contacts?: ContactContactsResponseListAllContactsWithScoreValues[];
  meta?: MetaContactsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsResponseListAllContactsWithScoreValuesSchema: Schema<ContactsResponseListAllContactsWithScoreValues> =
  s.object<ContactsResponseListAllContactsWithScoreValues>(
    {
      scoreValues: s.optional(s.array(s.unknown())),
      contacts: s.optional(
        s.array(s.lazy(() => contactContactsResponseListAllContactsWithScoreValuesSchema)),
      ),
      meta: s.optional(s.lazy(() => metaContactsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
