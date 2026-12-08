import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountAccountsNotesResponseUpdateAAccountNoteSchema,
  type AccountAccountsNotesResponseUpdateAAccountNote,
} from "./account-accounts-notes-response-update-aaccount-note.js";
import {
  noteAccountsNotesResponseSchema,
  type NoteAccountsNotesResponse,
} from "./note-accounts-notes-response.js";

export type AccountsNotesResponseUpdateAAccountNote = {
  accounts?: AccountAccountsNotesResponseUpdateAAccountNote[];
  note?: NoteAccountsNotesResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountsNotesResponseUpdateAAccountNoteSchema: Schema<AccountsNotesResponseUpdateAAccountNote> =
  s.object<AccountsNotesResponseUpdateAAccountNote>(
    {
      accounts: s.optional(s.array(s.lazy(() => accountAccountsNotesResponseUpdateAAccountNoteSchema))),
      note: s.optional(s.lazy(() => noteAccountsNotesResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
