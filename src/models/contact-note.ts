import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { simpleUserInternalSchema, simpleUserSchema, type SimpleUser } from "./simple-user.js";

export type ContactNote = {
  id: number;
  notes: string;
  contact: string;
  createdOn: Date;
  createdBy?: SimpleUser;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const contactNoteProperties: s.Shape<ContactNote> = {
  id: s.int(),
  notes: s.string(),
  contact: s.string(),
  createdOn: s.dateTime(),
  createdBy: s.optional(s.lazy(() => simpleUserInternalSchema)),
  _keysMap: {
    createdOn: "created_on",
    createdBy: "created_by",
  },
};

export const contactNoteInternalSchema: Schema<ContactNote> = s.object<ContactNote>(contactNoteProperties, {
  additionalProperties: s.json(),
});

export const contactNoteSchema: Schema<ContactNote> = s.lazySchema(() =>
  s.object<ContactNote>(
    {
      ...contactNoteProperties,
      createdBy: s.optional(s.lazy(() => simpleUserSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
