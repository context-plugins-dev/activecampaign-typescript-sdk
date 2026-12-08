import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountCustomFieldDatumAccountCustomFieldDataRequest = {
  /** Values for text */
  fieldValue?: string;
  /** Currency code for the `currency` value @default "Default Currency for Field" */
  fieldCurrency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldDatumAccountCustomFieldDataRequestSchema: Schema<AccountCustomFieldDatumAccountCustomFieldDataRequest> =
  s.object<AccountCustomFieldDatumAccountCustomFieldDataRequest>(
    {
      fieldValue: s.optional(s.string()),
      fieldCurrency: s.defaulted(s.string(), "Default Currency for Field"),
    },
    { additionalProperties: s.json() },
  );
