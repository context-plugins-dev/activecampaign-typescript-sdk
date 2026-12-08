import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { noteWithoutIsDraftSchema, type NoteWithoutIsDraft } from "./note-without-is-draft.js";

export type NotesResponseRetrieveANote = {
  note?: NoteWithoutIsDraft;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notesResponseRetrieveANoteSchema: Schema<NotesResponseRetrieveANote> =
  s.object<NotesResponseRetrieveANote>(
    {
      note: s.optional(s.lazy(() => noteWithoutIsDraftSchema)),
    },
    { additionalProperties: s.json() },
  );
