import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  noteActiveCampaignApiV3DealsApiSchema,
  type NoteActiveCampaignApiV3DealsApi,
} from "./note-active-campaign-api-v3-deals-api.js";

export type DealsNotesRequest = {
  note?: NoteActiveCampaignApiV3DealsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealsNotesRequestSchema: Schema<DealsNotesRequest> = s.object<DealsNotesRequest>(
  {
    note: s.optional(s.lazy(() => noteActiveCampaignApiV3DealsApiSchema)),
  },
  { additionalProperties: s.json() },
);
