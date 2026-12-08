import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountCustomFieldDatumAccountCustomFieldDataResponseSchema,
  type AccountCustomFieldDatumAccountCustomFieldDataResponse,
} from "./account-custom-field-datum-account-custom-field-data-response.js";

export type AccountCustomFieldDataResponseListAllCustomFieldValues2 = {
  accountCustomFieldData?: AccountCustomFieldDatumAccountCustomFieldDataResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldDataResponseListAllCustomFieldValues2Schema: Schema<AccountCustomFieldDataResponseListAllCustomFieldValues2> =
  s.object<AccountCustomFieldDataResponseListAllCustomFieldValues2>(
    {
      accountCustomFieldData: s.optional(
        s.array(s.lazy(() => accountCustomFieldDatumAccountCustomFieldDataResponseSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
