import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksSchema, type Links } from "./links.js";
import { ownerNoteSchema, type OwnerNote } from "./owner-note.js";

export type NoteNotesResponse = {
  note?: string;
  cdate?: string;
  mdate?: string;
  reltype?: string;
  /** @default 0 */
  relid?: number;
  userid?: string;
  links?: Links;
  owner?: OwnerNote;
  id?: string;
  user?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const noteNotesResponseSchema: Schema<NoteNotesResponse> = s.object<NoteNotesResponse>(
  {
    note: s.optional(s.string()),
    cdate: s.optional(s.string()),
    mdate: s.optional(s.string()),
    reltype: s.optional(s.string()),
    relid: s.defaulted(s.int(), 0),
    userid: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksSchema)),
    owner: s.optional(s.lazy(() => ownerNoteSchema)),
    id: s.optional(s.string()),
    user: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
