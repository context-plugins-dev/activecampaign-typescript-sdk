import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorDealCustomFieldDataResponseSchema,
  type ErrorDealCustomFieldDataResponse,
} from "./error-deal-custom-field-data-response.js";

export type DealCustomFieldDataResponseCreateCustomDealFieldValue = {
  errors?: ErrorDealCustomFieldDataResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealCustomFieldDataResponseCreateCustomDealFieldValueSchema: Schema<DealCustomFieldDataResponseCreateCustomDealFieldValue> =
  s.object<DealCustomFieldDataResponseCreateCustomDealFieldValue>(
    {
      errors: s.optional(s.array(s.lazy(() => errorDealCustomFieldDataResponseSchema))),
    },
    { additionalProperties: s.json() },
  );
