import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksSchema, type Links } from "./links.js";
import { ownerSchema, type Owner } from "./owner.js";

export type NoteAccountsNotesResponse = {
  cdate?: string;
  id?: string;
  links?: Links;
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

export const noteAccountsNotesResponseSchema: Schema<NoteAccountsNotesResponse> =
  s.object<NoteAccountsNotesResponse>(
    {
      cdate: s.optional(s.string()),
      id: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksSchema)),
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
