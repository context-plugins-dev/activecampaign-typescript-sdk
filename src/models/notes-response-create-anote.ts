import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactActiveCampaignApiV3FieldsApiSchema,
  type ContactActiveCampaignApiV3FieldsApi,
} from "./contact-active-campaign-api-v3-fields-api.js";
import { noteNotesResponseSchema, type NoteNotesResponse } from "./note-notes-response.js";

export type NotesResponseCreateANote = {
  contacts?: ContactActiveCampaignApiV3FieldsApi[];
  note?: NoteNotesResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notesResponseCreateANoteSchema: Schema<NotesResponseCreateANote> =
  s.object<NotesResponseCreateANote>(
    {
      contacts: s.optional(s.array(s.lazy(() => contactActiveCampaignApiV3FieldsApiSchema))),
      note: s.optional(s.lazy(() => noteNotesResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
