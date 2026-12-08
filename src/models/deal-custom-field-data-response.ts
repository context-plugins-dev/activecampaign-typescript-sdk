import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealCustomFieldDatumDealCustomFieldDataResponseSchema,
  type DealCustomFieldDatumDealCustomFieldDataResponse,
} from "./deal-custom-field-datum-deal-custom-field-data-response.js";

export type DealCustomFieldDataResponse = {
  dealCustomFieldDatum?: DealCustomFieldDatumDealCustomFieldDataResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealCustomFieldDataResponseSchema: Schema<DealCustomFieldDataResponse> =
  s.object<DealCustomFieldDataResponse>(
    {
      dealCustomFieldDatum: s.optional(s.lazy(() => dealCustomFieldDatumDealCustomFieldDataResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
