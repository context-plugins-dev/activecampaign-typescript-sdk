import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealCustomFieldMetumDealCustomFieldMetaRequestSchema,
  type DealCustomFieldMetumDealCustomFieldMetaRequest,
} from "./deal-custom-field-metum-deal-custom-field-meta-request.js";

export type DealCustomFieldMetaRequestUpdateACustomDealFieldMeta = {
  dealCustomFieldMetum?: DealCustomFieldMetumDealCustomFieldMetaRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealCustomFieldMetaRequestUpdateACustomDealFieldMetaSchema: Schema<DealCustomFieldMetaRequestUpdateACustomDealFieldMeta> =
  s.object<DealCustomFieldMetaRequestUpdateACustomDealFieldMeta>(
    {
      dealCustomFieldMetum: s.optional(s.lazy(() => dealCustomFieldMetumDealCustomFieldMetaRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
