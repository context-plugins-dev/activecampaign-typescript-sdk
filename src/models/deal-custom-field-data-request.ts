import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dealCustomFieldDatumSchema, type DealCustomFieldDatum } from "./deal-custom-field-datum.js";

export type DealCustomFieldDataRequest = {
  dealCustomFieldDatum?: DealCustomFieldDatum;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealCustomFieldDataRequestSchema: Schema<DealCustomFieldDataRequest> =
  s.object<DealCustomFieldDataRequest>(
    {
      dealCustomFieldDatum: s.optional(s.lazy(() => dealCustomFieldDatumSchema)),
    },
    { additionalProperties: s.json() },
  );
