import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetaWithoutCurrencies = {
  total?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaWithoutCurrenciesSchema: Schema<MetaWithoutCurrencies> = s.object<MetaWithoutCurrencies>(
  {
    total: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
