import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldActiveCampaignApiV3FieldsApi = {
  /** Title of the field being created */
  title: string;
  /**
   * Possible Values: dropdown, hidden, checkbox, date, text, datetime, textarea, NULL, listbox,
   * radio
   */
  type: string;
  /** Description of field being created */
  descript?: string;
  /** The perstag that represents the field being created */
  perstag?: string;
  /** Default value of the field being created */
  defval?: string;
  /** Show this field in the contact list view (Deprecated - no longer used) */
  showInList?: boolean;
  /** Num of rows for a textarea (Deprecated - no longer used) */
  rows?: number;
  /** Num of columns for a textarea (Deprecated - no longer used) */
  cols?: number;
  /** Show or hide this field when using the Form Builder */
  visible?: boolean;
  /**
   * Possible Vales: nimble, contactually, mindbody, salesforce, highrise, google_spreadsheets,
   * pipedrive, onepage, google_contacts, freshbooks, shopify, zendesk, etsy, NULL, bigcommerce,
   * capsule, bigcommerce_oauth, sugarcrm, zohocrm, batchbook
   */
  service?: string;
  /** Order of appearance in ‘My Fields’ tab. */
  ordernum?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldActiveCampaignApiV3FieldsApiSchema: Schema<FieldActiveCampaignApiV3FieldsApi> =
  s.object<FieldActiveCampaignApiV3FieldsApi>(
    {
      title: s.string(),
      type: s.string(),
      descript: s.optional(s.string()),
      perstag: s.optional(s.string()),
      defval: s.optional(s.string()),
      showInList: s.optional(s.boolean()),
      rows: s.optional(s.int()),
      cols: s.optional(s.int()),
      visible: s.optional(s.boolean()),
      service: s.optional(s.string()),
      ordernum: s.optional(s.int()),
      _keysMap: {
        showInList: "show_in_list",
      },
    },
    { additionalProperties: s.json() },
  );
