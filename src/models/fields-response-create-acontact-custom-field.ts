import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorActiveCampaignApiV3FieldsApiSchema,
  type ErrorActiveCampaignApiV3FieldsApi,
} from "./error-active-campaign-api-v3-fields-api.js";

export type FieldsResponseCreateAContactCustomField = {
  errors?: ErrorActiveCampaignApiV3FieldsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldsResponseCreateAContactCustomFieldSchema: Schema<FieldsResponseCreateAContactCustomField> =
  s.object<FieldsResponseCreateAContactCustomField>(
    {
      errors: s.optional(s.array(s.lazy(() => errorActiveCampaignApiV3FieldsApiSchema))),
    },
    { additionalProperties: s.json() },
  );
