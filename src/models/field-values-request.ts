import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldValueActiveCampaignApiV3FieldsApiSchema,
  type FieldValueActiveCampaignApiV3FieldsApi,
} from "./field-value-active-campaign-api-v3-fields-api.js";

export type FieldValuesRequest = {
  fieldValue?: FieldValueActiveCampaignApiV3FieldsApi;
  /**
   * If true, this will populate the missing required fields for this contact with default values
   *
   * @default false
   */
  useDefaults?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValuesRequestSchema: Schema<FieldValuesRequest> = s.object<FieldValuesRequest>(
  {
    fieldValue: s.optional(s.lazy(() => fieldValueActiveCampaignApiV3FieldsApiSchema)),
    useDefaults: s.defaulted(s.boolean(), false),
  },
  { additionalProperties: s.json() },
);
