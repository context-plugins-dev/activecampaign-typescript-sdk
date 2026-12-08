import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountContactWithCreatedTimestampSchema,
  type AccountContactWithCreatedTimestamp,
} from "./account-contact-with-created-timestamp.js";

export type AccountContactsResponseUpdateAnAssociation1 = {
  accountContact?: AccountContactWithCreatedTimestamp;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountContactsResponseUpdateAnAssociation1Schema: Schema<AccountContactsResponseUpdateAnAssociation1> =
  s.object<AccountContactsResponseUpdateAnAssociation1>(
    {
      accountContact: s.optional(s.lazy(() => accountContactWithCreatedTimestampSchema)),
    },
    { additionalProperties: s.json() },
  );
