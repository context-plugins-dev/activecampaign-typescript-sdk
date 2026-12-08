import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountCustomFieldDatumWithIdSchema,
  type AccountCustomFieldDatumWithId,
} from "./account-custom-field-datum-with-id.js";

export type AccountCustomFieldDataResponseUpdateACustomFieldValue = {
  accountCustomFieldDatum?: AccountCustomFieldDatumWithId;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldDataResponseUpdateACustomFieldValueSchema: Schema<AccountCustomFieldDataResponseUpdateACustomFieldValue> =
  s.object<AccountCustomFieldDataResponseUpdateACustomFieldValue>(
    {
      accountCustomFieldDatum: s.optional(s.lazy(() => accountCustomFieldDatumWithIdSchema)),
    },
    { additionalProperties: s.json() },
  );
