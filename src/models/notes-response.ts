import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";
import {
  noteActiveCampaignApiV3NotesApiSchema,
  type NoteActiveCampaignApiV3NotesApi,
} from "./note-active-campaign-api-v3-notes-api.js";

export type NotesResponse = {
  notes?: NoteActiveCampaignApiV3NotesApi[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notesResponseSchema: Schema<NotesResponse> = s.object<NotesResponse>(
  {
    notes: s.optional(s.array(s.lazy(() => noteActiveCampaignApiV3NotesApiSchema))),
    meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
  },
  { additionalProperties: s.json() },
);
