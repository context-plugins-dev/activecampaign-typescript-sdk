import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dealDealsNotesResponseSchema, type DealDealsNotesResponse } from "./deal-deals-notes-response.js";
import { noteDealsNotesResponseSchema, type NoteDealsNotesResponse } from "./note-deals-notes-response.js";

export type DealsNotesResponse = {
  deals?: DealDealsNotesResponse[];
  note?: NoteDealsNotesResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealsNotesResponseSchema: Schema<DealsNotesResponse> = s.object<DealsNotesResponse>(
  {
    deals: s.optional(s.array(s.lazy(() => dealDealsNotesResponseSchema))),
    note: s.optional(s.lazy(() => noteDealsNotesResponseSchema)),
  },
  { additionalProperties: s.json() },
);
