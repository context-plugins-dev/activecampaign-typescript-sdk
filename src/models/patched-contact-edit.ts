import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactNoteInternalSchema, contactNoteSchema, type ContactNote } from "./contact-note.js";
import {
  contactTagWhatsAppFlowsApiInternalSchema,
  contactTagWhatsAppFlowsApiSchema,
  type ContactTagWhatsAppFlowsApi,
} from "./contact-tag-whats-app-flows-api.js";

export type PatchedContactEdit = {
  phone?: string;
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  meta?: unknown;
  externalUrl?: string | null;
  isDeleted?: boolean;
  id?: string;
  /** @default "website" */
  source?: string;
  notes?: ContactNote[];
  createdOn?: Date;
  tags?: ContactTagWhatsAppFlowsApi[];
  externalId?: string | null;
  nativeId?: string | null;
  defaultAssignees?: number[];
  contactImport?: string | null;
  defaultChannel?: number | null;
  waId?: string | null;
  /**
   * If true, the `tags` will be overwritten with the new value. If false, the new value will be
   * merged with the existing value. Default is false.
   *
   * @default false
   */
  overwriteTags?: boolean;
  /**
   * If true, the `default_assignees` will be overwritten with the new value. If false, the new
   * value will be merged with the existing value. Default is false.
   *
   * @default false
   */
  overwriteDefaultAssignees?: boolean;
  /**
   * If true, the `meta` field will be overwritten with the new value. If false, the new value will
   * be merged with the existing value. Default is false.
   *
   * @default false
   */
  overwriteMeta?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const patchedContactEditProperties: s.Shape<PatchedContactEdit> = {
  phone: s.optional(s.string()),
  firstName: s.optionalNullable(s.string()),
  lastName: s.optionalNullable(s.string()),
  email: s.optionalNullable(s.string()),
  meta: s.optional(s.unknown()),
  externalUrl: s.optionalNullable(s.string()),
  isDeleted: s.optional(s.boolean()),
  id: s.optional(s.string()),
  source: s.defaulted(s.string(), "website"),
  notes: s.optional(s.array(s.lazy(() => contactNoteInternalSchema))),
  createdOn: s.optional(s.dateTime()),
  tags: s.optional(s.array(s.lazy(() => contactTagWhatsAppFlowsApiInternalSchema))),
  externalId: s.optionalNullable(s.string()),
  nativeId: s.optionalNullable(s.string()),
  defaultAssignees: s.optional(s.array(s.int())),
  contactImport: s.optionalNullable(s.string()),
  defaultChannel: s.optionalNullable(s.int()),
  waId: s.optionalNullable(s.string()),
  overwriteTags: s.defaulted(s.boolean(), false),
  overwriteDefaultAssignees: s.defaulted(s.boolean(), false),
  overwriteMeta: s.defaulted(s.boolean(), false),
  _keysMap: {
    firstName: "first_name",
    lastName: "last_name",
    externalUrl: "external_url",
    isDeleted: "is_deleted",
    createdOn: "created_on",
    externalId: "external_id",
    nativeId: "native_id",
    defaultAssignees: "default_assignees",
    contactImport: "contact_import",
    defaultChannel: "default_channel",
    waId: "wa_id",
    overwriteTags: "overwrite_tags",
    overwriteDefaultAssignees: "overwrite_default_assignees",
    overwriteMeta: "overwrite_meta",
  },
};

export const patchedContactEditInternalSchema: Schema<PatchedContactEdit> = s.object<PatchedContactEdit>(
  patchedContactEditProperties,
  { additionalProperties: s.json() },
);

export const patchedContactEditSchema: Schema<PatchedContactEdit> = s.lazySchema(() =>
  s.object<PatchedContactEdit>(
    {
      ...patchedContactEditProperties,
      phone: s.optional(s.string().check(s.maxLength(30))),
      firstName: s.optionalNullable(s.string().check(s.maxLength(100))),
      lastName: s.optionalNullable(s.string().check(s.maxLength(100))),
      email: s.optionalNullable(s.string().check(s.maxLength(254), s.email())),
      externalUrl: s.optionalNullable(s.string().check(s.maxLength(200), s.url())),
      notes: s.optional(s.array(s.lazy(() => contactNoteSchema))),
      tags: s.optional(s.array(s.lazy(() => contactTagWhatsAppFlowsApiSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
