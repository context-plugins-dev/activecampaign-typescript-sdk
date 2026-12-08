import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactReadSimple = {
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  meta?: unknown;
  canonicalPhone?: string | null;
  isDeleted?: boolean;
  phone: string;
  id: string;
  createdOn?: Date;
  lastUpdatedOn: Date;
  source: string;
  externalUrl?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const contactReadSimpleProperties: s.Shape<ContactReadSimple> = {
  firstName: s.optionalNullable(s.string()),
  lastName: s.optionalNullable(s.string()),
  email: s.optionalNullable(s.string()),
  meta: s.optional(s.unknown()),
  canonicalPhone: s.optionalNullable(s.string()),
  isDeleted: s.optional(s.boolean()),
  phone: s.string(),
  id: s.string(),
  createdOn: s.optional(s.dateTime()),
  lastUpdatedOn: s.dateTime(),
  source: s.string(),
  externalUrl: s.optionalNullable(s.string()),
  _keysMap: {
    firstName: "first_name",
    lastName: "last_name",
    canonicalPhone: "canonical_phone",
    isDeleted: "is_deleted",
    createdOn: "created_on",
    lastUpdatedOn: "last_updated_on",
    externalUrl: "external_url",
  },
};

export const contactReadSimpleInternalSchema: Schema<ContactReadSimple> = s.object<ContactReadSimple>(
  contactReadSimpleProperties,
  { additionalProperties: s.json() },
);

export const contactReadSimpleSchema: Schema<ContactReadSimple> = s.lazySchema(() =>
  s.object<ContactReadSimple>(
    {
      ...contactReadSimpleProperties,
      firstName: s.optionalNullable(s.string().check(s.maxLength(100))),
      lastName: s.optionalNullable(s.string().check(s.maxLength(100))),
      email: s.optionalNullable(s.string().check(s.maxLength(254), s.email())),
      canonicalPhone: s.optionalNullable(s.string().check(s.maxLength(30))),
      source: s.string().check(s.maxLength(255)),
      externalUrl: s.optionalNullable(s.string().check(s.maxLength(200), s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
