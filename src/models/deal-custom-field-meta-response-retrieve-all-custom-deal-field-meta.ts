import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealCustomFieldMetumDealCustomFieldMetaResponseRetrieveAllCustomDealFieldMetaSchema,
  type DealCustomFieldMetumDealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta,
} from "./deal-custom-field-metum-deal-custom-field-meta-response-retrieve-all-custom-deal-field-meta.js";

export type DealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta = {
  dealCustomFieldMeta?: DealCustomFieldMetumDealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealCustomFieldMetaResponseRetrieveAllCustomDealFieldMetaSchema: Schema<DealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta> =
  s.object<DealCustomFieldMetaResponseRetrieveAllCustomDealFieldMeta>(
    {
      dealCustomFieldMeta: s.optional(
        s.array(
          s.lazy(() => dealCustomFieldMetumDealCustomFieldMetaResponseRetrieveAllCustomDealFieldMetaSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
