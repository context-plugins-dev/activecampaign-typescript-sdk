import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountCustomFieldDatumAccountCustomFieldDataResponseSchema,
  type AccountCustomFieldDatumAccountCustomFieldDataResponse,
} from "./account-custom-field-datum-account-custom-field-data-response.js";

export type AccountCustomFieldDataResponse = {
  accountCustomFieldDatum?: AccountCustomFieldDatumAccountCustomFieldDataResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldDataResponseSchema: Schema<AccountCustomFieldDataResponse> =
  s.object<AccountCustomFieldDataResponse>(
    {
      accountCustomFieldDatum: s.optional(
        s.lazy(() => accountCustomFieldDatumAccountCustomFieldDataResponseSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
