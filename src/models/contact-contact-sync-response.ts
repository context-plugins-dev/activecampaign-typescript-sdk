import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksContactSchema, type LinksContact } from "./links-contact.js";

export type ContactContactSyncResponse = {
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  /** @default true */
  emailEmpty?: boolean;
  cdate?: string;
  udate?: string;
  orgid?: string;
  orgname?: string;
  links?: LinksContact;
  hash?: string;
  fieldValues?: string[];
  id?: string;
  organization?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactContactSyncResponseSchema: Schema<ContactContactSyncResponse> =
  s.object<ContactContactSyncResponse>(
    {
      email: s.optional(s.string()),
      phone: s.optional(s.string()),
      firstName: s.optional(s.string()),
      lastName: s.optional(s.string()),
      emailEmpty: s.defaulted(s.boolean(), true),
      cdate: s.optional(s.string()),
      udate: s.optional(s.string()),
      orgid: s.optional(s.string()),
      orgname: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksContactSchema)),
      hash: s.optional(s.string()),
      fieldValues: s.optional(s.array(s.string())),
      id: s.optional(s.string()),
      organization: s.optional(s.string()),
      _keysMap: {
        emailEmpty: "email_empty",
      },
    },
    { additionalProperties: s.json() },
  );
