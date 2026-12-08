import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountContactSchema, type AccountContact } from "./account-contact.js";

export type AccountContactsRequest = {
  accountContact?: AccountContact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountContactsRequestSchema: Schema<AccountContactsRequest> = s.object<AccountContactsRequest>(
  {
    accountContact: s.optional(s.lazy(() => accountContactSchema)),
  },
  { additionalProperties: s.json() },
);
