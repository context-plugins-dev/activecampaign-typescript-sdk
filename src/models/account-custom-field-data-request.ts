import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountCustomFieldDatumSchema, type AccountCustomFieldDatum } from "./account-custom-field-datum.js";

export type AccountCustomFieldDataRequest = {
  accountCustomFieldDatum?: AccountCustomFieldDatum;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldDataRequestSchema: Schema<AccountCustomFieldDataRequest> =
  s.object<AccountCustomFieldDataRequest>(
    {
      accountCustomFieldDatum: s.optional(s.lazy(() => accountCustomFieldDatumSchema)),
    },
    { additionalProperties: s.json() },
  );
