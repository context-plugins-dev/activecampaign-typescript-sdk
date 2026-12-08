import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  dealCustomFieldDataResponseCreateCustomDealFieldValueWithErrorsAsErrorListSchema,
  type DealCustomFieldDataResponseCreateCustomDealFieldValueWithErrorsAsErrorList,
} from "../deal-custom-field-data-response-create-custom-deal-field-value-with-errors-as-error-list.js";
import {
  dealCustomFieldDataResponseCreateCustomDealFieldValueSchema,
  type DealCustomFieldDataResponseCreateCustomDealFieldValue,
} from "../deal-custom-field-data-response-create-custom-deal-field-value.js";

export type DealCustomFieldDataResponseCreateCustomDealFieldValueOneOf =
  | DealCustomFieldDataResponseCreateCustomDealFieldValue
  | DealCustomFieldDataResponseCreateCustomDealFieldValueWithErrorsAsErrorList;

export const dealCustomFieldDataResponseCreateCustomDealFieldValueOneOfSchema: Schema<DealCustomFieldDataResponseCreateCustomDealFieldValueOneOf> =
  s.of<DealCustomFieldDataResponseCreateCustomDealFieldValueOneOf>(
    s.union([
      s.lazy(() => dealCustomFieldDataResponseCreateCustomDealFieldValueSchema),
      s.lazy(() => dealCustomFieldDataResponseCreateCustomDealFieldValueWithErrorsAsErrorListSchema),
    ]),
  );
