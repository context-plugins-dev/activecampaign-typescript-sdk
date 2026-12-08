import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountCustomFieldMetumAccountCustomFieldMetaRequest = {
  /** Name of the field */
  fieldLabel?: string;
  /**
   * Options for the field. Only necessary if field_type is dropdown, multiselect, radio, or
   * checkbox.
   */
  fieldOptions?: string[];
  /** Default value of the field */
  fieldDefault?: string;
  /** Whether or not the field is visible on forms */
  isFormVisible?: boolean;
  /** Order for displaying the field on Manage Fields page and deal profiles */
  displayOrder?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldMetumAccountCustomFieldMetaRequestSchema: Schema<AccountCustomFieldMetumAccountCustomFieldMetaRequest> =
  s.object<AccountCustomFieldMetumAccountCustomFieldMetaRequest>(
    {
      fieldLabel: s.optional(s.string()),
      fieldOptions: s.optional(s.array(s.string())),
      fieldDefault: s.optional(s.string()),
      isFormVisible: s.optional(s.boolean()),
      displayOrder: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
