import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldValueActiveCampaignApiV3FieldsApi = {
  /** ID of the contact whose field value you're updating */
  contact: string;
  /** ID of the custom field whose value you're updating for the contact */
  field: string;
  /**
   * Value for the field that you're updating. For multi-select options this needs to be in the
   * format of ||option1||option2||
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValueActiveCampaignApiV3FieldsApiSchema: Schema<FieldValueActiveCampaignApiV3FieldsApi> =
  s.object<FieldValueActiveCampaignApiV3FieldsApi>(
    {
      contact: s.string(),
      field: s.string(),
      value: s.string(),
    },
    { additionalProperties: s.json() },
  );
