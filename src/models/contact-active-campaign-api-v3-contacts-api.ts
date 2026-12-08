import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactActiveCampaignApiV3ContactsApi = {
  /**
   * Email address of the new contact. Example: 'test@example.com'. This field is required unless a
   * phone number is provided and the account has opted-in to phone only contacts.
   */
  email?: string;
  /** Option to allow phone-only contacts. */
  allowNullEmail?: boolean;
  /** First name of the new contact. */
  firstName?: string;
  /** Last name of the new contact. */
  lastName?: string;
  /** Phone number of the contact. */
  phone?: string;
  /** Contact's custom field values [{field id, value}] */
  fieldValues?: unknown[];
  /** (Deprecated) Please use Account-Contact end points */
  orgid?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactActiveCampaignApiV3ContactsApiSchema: Schema<ContactActiveCampaignApiV3ContactsApi> =
  s.object<ContactActiveCampaignApiV3ContactsApi>(
    {
      email: s.optional(s.string()),
      allowNullEmail: s.optional(s.boolean()),
      firstName: s.optional(s.string()),
      lastName: s.optional(s.string()),
      phone: s.optional(s.string()),
      fieldValues: s.optional(s.array(s.unknown())),
      orgid: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
