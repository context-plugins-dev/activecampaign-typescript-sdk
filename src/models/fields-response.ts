import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldFieldsResponseSchema, type FieldFieldsResponse } from "./field-fields-response.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";

export type FieldsResponse = {
  fieldOptions?: unknown[];
  fieldRels?: unknown[];
  fields?: FieldFieldsResponse[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldsResponseSchema: Schema<FieldsResponse> = s.object<FieldsResponse>(
  {
    fieldOptions: s.optional(s.array(s.unknown())),
    fieldRels: s.optional(s.array(s.unknown())),
    fields: s.optional(s.array(s.lazy(() => fieldFieldsResponseSchema))),
    meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
  },
  { additionalProperties: s.json() },
);
