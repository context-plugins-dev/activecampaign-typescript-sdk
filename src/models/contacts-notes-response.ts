import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  noteActiveCampaignApiV3ContactsApiSchema,
  type NoteActiveCampaignApiV3ContactsApi,
} from "./note-active-campaign-api-v3-contacts-api.js";

export type ContactsNotesResponse = {
  notes?: NoteActiveCampaignApiV3ContactsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsNotesResponseSchema: Schema<ContactsNotesResponse> = s.object<ContactsNotesResponse>(
  {
    notes: s.optional(s.array(s.lazy(() => noteActiveCampaignApiV3ContactsApiSchema))),
  },
  { additionalProperties: s.json() },
);
