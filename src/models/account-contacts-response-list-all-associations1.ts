import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountContactWithCreatedTimestampSchema,
  type AccountContactWithCreatedTimestamp,
} from "./account-contact-with-created-timestamp.js";
import {
  metaAccountContactsResponseSchema,
  type MetaAccountContactsResponse,
} from "./meta-account-contacts-response.js";

export type AccountContactsResponseListAllAssociations1 = {
  accountContacts?: AccountContactWithCreatedTimestamp[];
  meta?: MetaAccountContactsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountContactsResponseListAllAssociations1Schema: Schema<AccountContactsResponseListAllAssociations1> =
  s.object<AccountContactsResponseListAllAssociations1>(
    {
      accountContacts: s.optional(s.array(s.lazy(() => accountContactWithCreatedTimestampSchema))),
      meta: s.optional(s.lazy(() => metaAccountContactsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
