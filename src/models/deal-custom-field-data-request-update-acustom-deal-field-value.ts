import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealCustomFieldDatumDealCustomFieldDataRequestSchema,
  type DealCustomFieldDatumDealCustomFieldDataRequest,
} from "./deal-custom-field-datum-deal-custom-field-data-request.js";

export type DealCustomFieldDataRequestUpdateACustomDealFieldValue = {
  dealCustomFieldDatum?: DealCustomFieldDatumDealCustomFieldDataRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealCustomFieldDataRequestUpdateACustomDealFieldValueSchema: Schema<DealCustomFieldDataRequestUpdateACustomDealFieldValue> =
  s.object<DealCustomFieldDataRequestUpdateACustomDealFieldValue>(
    {
      dealCustomFieldDatum: s.optional(s.lazy(() => dealCustomFieldDatumDealCustomFieldDataRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
