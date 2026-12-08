import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Field = {
  /** Field ID, ID of the Custom Field Meta Data */
  customFieldId: number;
  /**
   * Updated field value. For `currency` field, this needs to be in cents not dollars (or 100 x Base
   * Unit).
   */
  fieldValue: string;
  /**
   * Required only for the `currency` field type. The three letter currency code for the currency
   * value
   */
  fieldCurrency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldSchema: Schema<Field> = s.object<Field>(
  {
    customFieldId: s.int(),
    fieldValue: s.string(),
    fieldCurrency: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
