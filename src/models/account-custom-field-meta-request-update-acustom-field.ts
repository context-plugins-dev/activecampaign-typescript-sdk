import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountCustomFieldMetumAccountCustomFieldMetaRequestSchema,
  type AccountCustomFieldMetumAccountCustomFieldMetaRequest,
} from "./account-custom-field-metum-account-custom-field-meta-request.js";

export type AccountCustomFieldMetaRequestUpdateACustomField = {
  accountCustomFieldMetum?: AccountCustomFieldMetumAccountCustomFieldMetaRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldMetaRequestUpdateACustomFieldSchema: Schema<AccountCustomFieldMetaRequestUpdateACustomField> =
  s.object<AccountCustomFieldMetaRequestUpdateACustomField>(
    {
      accountCustomFieldMetum: s.optional(
        s.lazy(() => accountCustomFieldMetumAccountCustomFieldMetaRequestSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
