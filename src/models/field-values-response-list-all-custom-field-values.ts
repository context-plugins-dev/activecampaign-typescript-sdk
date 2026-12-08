import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldValueFieldValuesResponseSchema,
  type FieldValueFieldValuesResponse,
} from "./field-value-field-values-response.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";

export type FieldValuesResponseListAllCustomFieldValues = {
  fieldValues?: FieldValueFieldValuesResponse[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValuesResponseListAllCustomFieldValuesSchema: Schema<FieldValuesResponseListAllCustomFieldValues> =
  s.object<FieldValuesResponseListAllCustomFieldValues>(
    {
      fieldValues: s.optional(s.array(s.lazy(() => fieldValueFieldValuesResponseSchema))),
      meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
