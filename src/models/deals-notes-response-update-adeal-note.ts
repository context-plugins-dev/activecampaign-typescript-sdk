import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealDealsNotesResponseUpdateADealNoteSchema,
  type DealDealsNotesResponseUpdateADealNote,
} from "./deal-deals-notes-response-update-adeal-note.js";
import { noteDealsNotesResponseSchema, type NoteDealsNotesResponse } from "./note-deals-notes-response.js";

export type DealsNotesResponseUpdateADealNote = {
  deals?: DealDealsNotesResponseUpdateADealNote[];
  note?: NoteDealsNotesResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealsNotesResponseUpdateADealNoteSchema: Schema<DealsNotesResponseUpdateADealNote> =
  s.object<DealsNotesResponseUpdateADealNote>(
    {
      deals: s.optional(s.array(s.lazy(() => dealDealsNotesResponseUpdateADealNoteSchema))),
      note: s.optional(s.lazy(() => noteDealsNotesResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
