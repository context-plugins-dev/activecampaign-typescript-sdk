import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NoteNotesRequestUpdateANote = {
  note: string;
  /** Possible Values: Activity, Deal, DealTask, Subscriber, CustomerAccount */
  reltype: string;
  relid: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const noteNotesRequestUpdateANoteSchema: Schema<NoteNotesRequestUpdateANote> =
  s.object<NoteNotesRequestUpdateANote>(
    {
      note: s.string(),
      reltype: s.string(),
      relid: s.string(),
    },
    { additionalProperties: s.json() },
  );
