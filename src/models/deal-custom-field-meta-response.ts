import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealCustomFieldMetumDealCustomFieldMetaResponseSchema,
  type DealCustomFieldMetumDealCustomFieldMetaResponse,
} from "./deal-custom-field-metum-deal-custom-field-meta-response.js";

export type DealCustomFieldMetaResponse = {
  dealCustomFieldMetum?: DealCustomFieldMetumDealCustomFieldMetaResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealCustomFieldMetaResponseSchema: Schema<DealCustomFieldMetaResponse> =
  s.object<DealCustomFieldMetaResponse>(
    {
      dealCustomFieldMetum: s.optional(s.lazy(() => dealCustomFieldMetumDealCustomFieldMetaResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
