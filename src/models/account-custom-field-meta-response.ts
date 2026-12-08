import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountCustomFieldMetumAccountCustomFieldMetaResponseSchema,
  type AccountCustomFieldMetumAccountCustomFieldMetaResponse,
} from "./account-custom-field-metum-account-custom-field-meta-response.js";

export type AccountCustomFieldMetaResponse = {
  accountCustomFieldMetum?: AccountCustomFieldMetumAccountCustomFieldMetaResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldMetaResponseSchema: Schema<AccountCustomFieldMetaResponse> =
  s.object<AccountCustomFieldMetaResponse>(
    {
      accountCustomFieldMetum: s.optional(
        s.lazy(() => accountCustomFieldMetumAccountCustomFieldMetaResponseSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
