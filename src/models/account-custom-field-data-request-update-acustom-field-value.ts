import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountCustomFieldDatumAccountCustomFieldDataRequestSchema,
  type AccountCustomFieldDatumAccountCustomFieldDataRequest,
} from "./account-custom-field-datum-account-custom-field-data-request.js";

export type AccountCustomFieldDataRequestUpdateACustomFieldValue = {
  accountCustomFieldDatum?: AccountCustomFieldDatumAccountCustomFieldDataRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldDataRequestUpdateACustomFieldValueSchema: Schema<AccountCustomFieldDataRequestUpdateACustomFieldValue> =
  s.object<AccountCustomFieldDataRequestUpdateACustomFieldValue>(
    {
      accountCustomFieldDatum: s.optional(
        s.lazy(() => accountCustomFieldDatumAccountCustomFieldDataRequestSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
