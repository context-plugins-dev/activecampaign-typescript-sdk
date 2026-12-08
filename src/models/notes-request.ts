import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { noteNotesRequestSchema, type NoteNotesRequest } from "./note-notes-request.js";

export type NotesRequest = {
  note?: NoteNotesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notesRequestSchema: Schema<NotesRequest> = s.object<NotesRequest>(
  {
    note: s.optional(s.lazy(() => noteNotesRequestSchema)),
  },
  { additionalProperties: s.json() },
);
