import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksNote = {
  activities?: string;
  user?: string;
  mentions?: string;
  notes?: string;
  owner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksNoteSchema: Schema<LinksNote> = s.object<LinksNote>(
  {
    activities: s.optional(s.string()),
    user: s.optional(s.string()),
    mentions: s.optional(s.string()),
    notes: s.optional(s.string()),
    owner: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
