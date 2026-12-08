import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsOrganization404ErrorRetrieveContactOrganization = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsOrganization404ErrorRetrieveContactOrganizationSchema: Schema<ContactsOrganization404ErrorRetrieveContactOrganization> =
  s.object<ContactsOrganization404ErrorRetrieveContactOrganization>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
