import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountContactWithCreatedTimestampSchema,
  type AccountContactWithCreatedTimestamp,
} from "./account-contact-with-created-timestamp.js";
import {
  metaAccountContactsResponseRetrieveAnAssociationSchema,
  type MetaAccountContactsResponseRetrieveAnAssociation,
} from "./meta-account-contacts-response-retrieve-an-association.js";

export type AccountContactsResponseRetrieveAnAssociation = {
  accountContact?: AccountContactWithCreatedTimestamp;
  meta?: MetaAccountContactsResponseRetrieveAnAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountContactsResponseRetrieveAnAssociationSchema: Schema<AccountContactsResponseRetrieveAnAssociation> =
  s.object<AccountContactsResponseRetrieveAnAssociation>(
    {
      accountContact: s.optional(s.lazy(() => accountContactWithCreatedTimestampSchema)),
      meta: s.optional(s.lazy(() => metaAccountContactsResponseRetrieveAnAssociationSchema)),
    },
    { additionalProperties: s.json() },
  );
