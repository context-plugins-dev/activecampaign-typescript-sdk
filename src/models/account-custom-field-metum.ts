import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountCustomFieldMetum = {
  /** Name of the field */
  fieldLabel: string;
  /**
   * Type of field. Possible values are: `text`, `textarea`, `date`, `datetime`, `dropdown`,
   * `multiselect`, `radio`, `checkbox`, `hidden`, `currency`, or `number`.
   */
  fieldType: string;
  /**
   * Options for the field. Only necessary if `field_type` is `dropdown`, `multiselect`, `radio`, or
   * `checkbox`.
   */
  fieldOptions?: string[];
  /** Default value of the field */
  fieldDefault?: string;
  /**
   * The 3-letter currency code of the default currency for the field. Only necessary if
   * `field_type` is `currency`.
   */
  fieldDefaultCurrency?: string;
  /** Whether or not the field is visible on forms */
  isFormVisible?: boolean;
  /** Order for displaying the field on Manage Fields page and deal profiles */
  displayOrder?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldMetumSchema: Schema<AccountCustomFieldMetum> =
  s.object<AccountCustomFieldMetum>(
    {
      fieldLabel: s.string(),
      fieldType: s.string(),
      fieldOptions: s.optional(s.array(s.string())),
      fieldDefault: s.optional(s.string()),
      fieldDefaultCurrency: s.optional(s.string()),
      isFormVisible: s.optional(s.boolean()),
      displayOrder: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
