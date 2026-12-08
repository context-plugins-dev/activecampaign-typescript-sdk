import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactContactsRequest = {
  /** Contact's email address */
  email?: string;
  /** Contact's first name */
  firstName?: string;
  /** Contact's last name */
  lastName?: string;
  /** Contact's phone number */
  phone?: string;
  /** Contact's custom field values [{field, value}] */
  fieldValues?: unknown[];
  /** (Deprecated) Please use the the Delete endpoint */
  deleted?: boolean;
  /** (Deprecated) Please use Account-Contact end points */
  orgid?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactContactsRequestSchema: Schema<ContactContactsRequest> = s.object<ContactContactsRequest>(
  {
    email: s.optional(s.string()),
    firstName: s.optional(s.string()),
    lastName: s.optional(s.string()),
    phone: s.optional(s.string()),
    fieldValues: s.optional(s.array(s.unknown())),
    deleted: s.optional(s.boolean()),
    orgid: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
