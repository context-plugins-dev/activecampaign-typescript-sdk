import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksAccountContactSchema, type LinksAccountContact } from "./links-account-contact.js";

export type AccountContactAccountContactsResponse = {
  /** @default 0 */
  account?: number;
  /** @default 0 */
  contact?: number;
  jobTitle?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  links?: LinksAccountContact;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountContactAccountContactsResponseSchema: Schema<AccountContactAccountContactsResponse> =
  s.object<AccountContactAccountContactsResponse>(
    {
      account: s.defaulted(s.int(), 0),
      contact: s.defaulted(s.int(), 0),
      jobTitle: s.optional(s.string()),
      createdTimestamp: s.optional(s.string()),
      updatedTimestamp: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksAccountContactSchema)),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
