import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactContactSyncRequest = {
  /** Email address of the contact to sync */
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  /** Contact's custom field values [{field, value}] */
  fieldValues?: unknown[];
  /** (Deprecated) Please use Account-Contact end points */
  orgid?: number;
  /** (Deprecated) Please use the DELETE endpoint */
  deleted?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactContactSyncRequestSchema: Schema<ContactContactSyncRequest> =
  s.object<ContactContactSyncRequest>(
    {
      email: s.string(),
      firstName: s.optional(s.string()),
      lastName: s.optional(s.string()),
      phone: s.optional(s.string()),
      fieldValues: s.optional(s.array(s.unknown())),
      orgid: s.optional(s.int()),
      deleted: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
