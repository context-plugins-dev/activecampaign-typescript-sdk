import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksAccountSchema, type LinksAccount } from "./links-account.js";

export type AccountAccountsNotesResponseUpdateAAccountNote = {
  name?: string;
  accountUrl?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  links?: LinksAccount;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountAccountsNotesResponseUpdateAAccountNoteSchema: Schema<AccountAccountsNotesResponseUpdateAAccountNote> =
  s.object<AccountAccountsNotesResponseUpdateAAccountNote>(
    {
      name: s.optional(s.string()),
      accountUrl: s.optional(s.string()),
      createdTimestamp: s.optional(s.string()),
      updatedTimestamp: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksAccountSchema)),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
