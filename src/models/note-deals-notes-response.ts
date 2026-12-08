import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksNoteSchema, type LinksNote } from "./links-note.js";
import { ownerSchema, type Owner } from "./owner.js";

export type NoteDealsNotesResponse = {
  cdate?: string;
  id?: string;
  links?: LinksNote;
  mdate?: string;
  note?: string;
  owner?: Owner;
  relid?: string;
  reltype?: string;
  user?: string;
  userid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const noteDealsNotesResponseSchema: Schema<NoteDealsNotesResponse> = s.object<NoteDealsNotesResponse>(
  {
    cdate: s.optional(s.string()),
    id: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksNoteSchema)),
    mdate: s.optional(s.string()),
    note: s.optional(s.string()),
    owner: s.optional(s.lazy(() => ownerSchema)),
    relid: s.optional(s.string()),
    reltype: s.optional(s.string()),
    user: s.optional(s.string()),
    userid: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
