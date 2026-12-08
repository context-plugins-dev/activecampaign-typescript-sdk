import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksNoteSchema, type LinksNote } from "./links-note.js";
import { ownerSchema, type Owner } from "./owner.js";

export type NoteActiveCampaignApiV3ContactsApi = {
  relid?: string;
  reltype?: string;
  userid?: string;
  isDraft?: string;
  cdate?: string;
  mdate?: string;
  note?: string;
  links?: LinksNote;
  id?: string;
  user?: string;
  owner?: Owner;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const noteActiveCampaignApiV3ContactsApiSchema: Schema<NoteActiveCampaignApiV3ContactsApi> =
  s.object<NoteActiveCampaignApiV3ContactsApi>(
    {
      relid: s.optional(s.string()),
      reltype: s.optional(s.string()),
      userid: s.optional(s.string()),
      isDraft: s.optional(s.string()),
      cdate: s.optional(s.string()),
      mdate: s.optional(s.string()),
      note: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksNoteSchema)),
      id: s.optional(s.string()),
      user: s.optional(s.string()),
      owner: s.optional(s.lazy(() => ownerSchema)),
      _keysMap: {
        isDraft: "is_draft",
      },
    },
    { additionalProperties: s.json() },
  );
