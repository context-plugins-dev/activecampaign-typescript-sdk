import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactActiveCampaignApiV3FieldsApiSchema,
  type ContactActiveCampaignApiV3FieldsApi,
} from "./contact-active-campaign-api-v3-fields-api.js";
import { fieldValueWithCdateSchema, type FieldValueWithCdate } from "./field-value-with-cdate.js";

export type FieldValuesResponse = {
  contacts?: ContactActiveCampaignApiV3FieldsApi[];
  fieldValue?: FieldValueWithCdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValuesResponseSchema: Schema<FieldValuesResponse> = s.object<FieldValuesResponse>(
  {
    contacts: s.optional(s.array(s.lazy(() => contactActiveCampaignApiV3FieldsApiSchema))),
    fieldValue: s.optional(s.lazy(() => fieldValueWithCdateSchema)),
  },
  { additionalProperties: s.json() },
);
