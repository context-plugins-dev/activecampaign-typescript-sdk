import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountAccountsNotesResponseSchema,
  type AccountAccountsNotesResponse,
} from "./account-accounts-notes-response.js";
import {
  noteAccountsNotesResponseSchema,
  type NoteAccountsNotesResponse,
} from "./note-accounts-notes-response.js";

export type AccountsNotesResponse = {
  accounts?: AccountAccountsNotesResponse[];
  note?: NoteAccountsNotesResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountsNotesResponseSchema: Schema<AccountsNotesResponse> = s.object<AccountsNotesResponse>(
  {
    accounts: s.optional(s.array(s.lazy(() => accountAccountsNotesResponseSchema))),
    note: s.optional(s.lazy(() => noteAccountsNotesResponseSchema)),
  },
  { additionalProperties: s.json() },
);
