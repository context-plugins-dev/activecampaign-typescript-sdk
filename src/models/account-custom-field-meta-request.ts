import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountCustomFieldMetumSchema, type AccountCustomFieldMetum } from "./account-custom-field-metum.js";

export type AccountCustomFieldMetaRequest = {
  accountCustomFieldMetum?: AccountCustomFieldMetum;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldMetaRequestSchema: Schema<AccountCustomFieldMetaRequest> =
  s.object<AccountCustomFieldMetaRequest>(
    {
      accountCustomFieldMetum: s.optional(s.lazy(() => accountCustomFieldMetumSchema)),
    },
    { additionalProperties: s.json() },
  );
