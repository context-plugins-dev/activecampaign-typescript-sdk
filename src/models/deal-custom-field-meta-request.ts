import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dealCustomFieldMetumSchema, type DealCustomFieldMetum } from "./deal-custom-field-metum.js";

export type DealCustomFieldMetaRequest = {
  dealCustomFieldMetum?: DealCustomFieldMetum;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealCustomFieldMetaRequestSchema: Schema<DealCustomFieldMetaRequest> =
  s.object<DealCustomFieldMetaRequest>(
    {
      dealCustomFieldMetum: s.optional(s.lazy(() => dealCustomFieldMetumSchema)),
    },
    { additionalProperties: s.json() },
  );
