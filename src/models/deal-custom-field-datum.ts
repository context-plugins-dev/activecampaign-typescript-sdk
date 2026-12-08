import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DealCustomFieldDatum = {
  /** The ID of the deal this field value relates to */
  dealId: number;
  /** The ID of the custom field metum this field value relates to */
  customFieldId: number;
  /**
   * Values for the field. (For `currency` field only, this needs to be in cents: eg, 10050 = 100.5)
   */
  fieldValue: string;
  /** Currency code for the money value @default "Default Currency for Field" */
  fieldCurrency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealCustomFieldDatumSchema: Schema<DealCustomFieldDatum> = s.object<DealCustomFieldDatum>(
  {
    dealId: s.int(),
    customFieldId: s.int(),
    fieldValue: s.string(),
    fieldCurrency: s.defaulted(s.string(), "Default Currency for Field"),
  },
  { additionalProperties: s.json() },
);
