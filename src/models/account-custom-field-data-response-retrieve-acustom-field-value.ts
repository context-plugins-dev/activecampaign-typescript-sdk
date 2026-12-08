import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountCustomFieldDatumWithIdSchema,
  type AccountCustomFieldDatumWithId,
} from "./account-custom-field-datum-with-id.js";

export type AccountCustomFieldDataResponseRetrieveACustomFieldValue = {
  accountCustomFieldDatum?: AccountCustomFieldDatumWithId;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldDataResponseRetrieveACustomFieldValueSchema: Schema<AccountCustomFieldDataResponseRetrieveACustomFieldValue> =
  s.object<AccountCustomFieldDataResponseRetrieveACustomFieldValue>(
    {
      accountCustomFieldDatum: s.optional(s.lazy(() => accountCustomFieldDatumWithIdSchema)),
    },
    { additionalProperties: s.json() },
  );
