import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NoteActiveCampaignApiV3DealsApi = {
  /** The Deal note's content */
  note: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const noteActiveCampaignApiV3DealsApiSchema: Schema<NoteActiveCampaignApiV3DealsApi> =
  s.object<NoteActiveCampaignApiV3DealsApi>(
    {
      note: s.string(),
    },
    { additionalProperties: s.json() },
  );
