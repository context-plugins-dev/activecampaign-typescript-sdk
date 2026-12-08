import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  noteNotesRequestUpdateANoteSchema,
  type NoteNotesRequestUpdateANote,
} from "./note-notes-request-update-anote.js";

export type NotesRequestUpdateANote = {
  note?: NoteNotesRequestUpdateANote;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notesRequestUpdateANoteSchema: Schema<NotesRequestUpdateANote> =
  s.object<NotesRequestUpdateANote>(
    {
      note: s.optional(s.lazy(() => noteNotesRequestUpdateANoteSchema)),
    },
    { additionalProperties: s.json() },
  );
