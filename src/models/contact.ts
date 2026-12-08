import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldActiveCampaignApiV3BulkImportApiSchema,
  type FieldActiveCampaignApiV3BulkImportApi,
} from "./field-active-campaign-api-v3-bulk-import-api.js";
import { subscribeSchema, type Subscribe } from "./subscribe.js";
import { unsubscribeSchema, type Unsubscribe } from "./unsubscribe.js";

export type Contact = {
  /** The contact's email. */
  email: string;
  /** The contact's first name */
  firstName?: string;
  /** The contact's last name. */
  lastName?: string;
  /** The contact’s phone number. */
  phone?: string;
  /** The name of the contact’s account. */
  customerAcctName?: string;
  /**
   * Each string in the array will be added as a single tag to the contact. New tags will be created
   * if they do not already exist.
   */
  tags?: string[];
  /**
   * A list of custom fields to apply to the contact. Each field must contain two fields: Each
   * contact may have up to N custom fields.
   */
  fields?: FieldActiveCampaignApiV3BulkImportApi[];
  /**
   * An array of lists to subscribe the contact to. Contacts may not be subscribed to lists which
   * they have previously unsubscribed from. Each list object contains a single field.
   */
  subscribe?: Subscribe[];
  /** An array of lists to unsubscribe the contact to. Each list object contains a single field. */
  unsubscribe?: Unsubscribe[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactSchema: Schema<Contact> = s.object<Contact>(
  {
    email: s.string(),
    firstName: s.optional(s.string()),
    lastName: s.optional(s.string()),
    phone: s.optional(s.string()),
    customerAcctName: s.optional(s.string()),
    tags: s.optional(s.array(s.string())),
    fields: s.optional(s.array(s.lazy(() => fieldActiveCampaignApiV3BulkImportApiSchema))),
    subscribe: s.optional(s.array(s.lazy(() => subscribeSchema))),
    unsubscribe: s.optional(s.array(s.lazy(() => unsubscribeSchema))),
    _keysMap: {
      firstName: "first_name",
      lastName: "last_name",
      customerAcctName: "customer_acct_name",
    },
  },
  { additionalProperties: s.json() },
);
