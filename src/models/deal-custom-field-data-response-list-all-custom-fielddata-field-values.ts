import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealCustomFieldDatumDealCustomFieldDataResponseSchema,
  type DealCustomFieldDatumDealCustomFieldDataResponse,
} from "./deal-custom-field-datum-deal-custom-field-data-response.js";

export type DealCustomFieldDataResponseListAllCustomFielddataFieldValues = {
  dealCustomFieldData?: DealCustomFieldDatumDealCustomFieldDataResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealCustomFieldDataResponseListAllCustomFielddataFieldValuesSchema: Schema<DealCustomFieldDataResponseListAllCustomFielddataFieldValues> =
  s.object<DealCustomFieldDataResponseListAllCustomFielddataFieldValues>(
    {
      dealCustomFieldData: s.optional(
        s.array(s.lazy(() => dealCustomFieldDatumDealCustomFieldDataResponseSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
