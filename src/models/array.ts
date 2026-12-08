import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Array = {
  /** The ID of the account this field value relates to */
  customerAccountId: number;
  /** The ID of the custom field metum this field value relates to */
  customFieldId: number;
  /**
   * Values for the field. (For currency field only, this needs to be in cents: eg, 10050 = 100.5)
   */
  fieldValue: string;
  /** Currency code for the money value */
  fieldCurrency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const arraySchema: Schema<Array> = s.object<Array>(
  {
    customerAccountId: s.int(),
    customFieldId: s.int(),
    fieldValue: s.string(),
    fieldCurrency: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
