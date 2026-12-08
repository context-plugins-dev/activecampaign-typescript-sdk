import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldFieldsRequest = {
  /**
   * Possible Values: dropdown, hidden, checkbox, date, datetime, text, textarea, NULL, listbox,
   * radio
   */
  type?: string;
  /** Title of the field being updated */
  title?: string;
  /** Description of field being updated */
  descript?: string;
  /** The perstag that represents the field being created */
  perstag?: string;
  /** Default value of the field being created */
  defval?: string;
  /** Show this field in the contact list view (No longer Used) */
  showInList?: boolean;
  /** Setting to show/hide field */
  visible?: boolean;
  /**
   * Possible Vales: nimble, contactually, mindbody, salesforce, highrise, google_spreadsheets,
   * pipedrive, onepage, google_contacts, freshbooks, shopify, zendesk, etsy, NULL, bigcommerce,
   * capsule, bigcommerce_oauth, sugarcrm, zohocrm, batchbook
   */
  service?: string;
  /** Order of appearance in ‘My Fields’ tab. */
  ordernum?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldFieldsRequestSchema: Schema<FieldFieldsRequest> = s.object<FieldFieldsRequest>(
  {
    type: s.optional(s.string()),
    title: s.optional(s.string()),
    descript: s.optional(s.string()),
    perstag: s.optional(s.string()),
    defval: s.optional(s.string()),
    showInList: s.optional(s.boolean()),
    visible: s.optional(s.boolean()),
    service: s.optional(s.string()),
    ordernum: s.optional(s.string()),
    _keysMap: {
      showInList: "show_in_list",
    },
  },
  { additionalProperties: s.json() },
);
