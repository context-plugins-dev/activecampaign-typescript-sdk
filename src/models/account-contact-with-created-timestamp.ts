import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksAccountContactSchema, type LinksAccountContact } from "./links-account-contact.js";

export type AccountContactWithCreatedTimestamp = {
  account?: string;
  contact?: string;
  jobTitle?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  links?: LinksAccountContact;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountContactWithCreatedTimestampSchema: Schema<AccountContactWithCreatedTimestamp> =
  s.object<AccountContactWithCreatedTimestamp>(
    {
      account: s.optional(s.string()),
      contact: s.optional(s.string()),
      jobTitle: s.optional(s.string()),
      createdTimestamp: s.optional(s.string()),
      updatedTimestamp: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksAccountContactSchema)),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
