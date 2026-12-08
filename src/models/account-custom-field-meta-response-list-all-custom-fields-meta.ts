import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountCustomFieldMetumAccountCustomFieldMetaResponseListAllCustomFieldsMetaSchema,
  type AccountCustomFieldMetumAccountCustomFieldMetaResponseListAllCustomFieldsMeta,
} from "./account-custom-field-metum-account-custom-field-meta-response-list-all-custom-fields-meta.js";

export type AccountCustomFieldMetaResponseListAllCustomFieldsMeta = {
  accountCustomFieldMeta?: AccountCustomFieldMetumAccountCustomFieldMetaResponseListAllCustomFieldsMeta[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldMetaResponseListAllCustomFieldsMetaSchema: Schema<AccountCustomFieldMetaResponseListAllCustomFieldsMeta> =
  s.object<AccountCustomFieldMetaResponseListAllCustomFieldsMeta>(
    {
      accountCustomFieldMeta: s.optional(
        s.array(
          s.lazy(() => accountCustomFieldMetumAccountCustomFieldMetaResponseListAllCustomFieldsMetaSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
