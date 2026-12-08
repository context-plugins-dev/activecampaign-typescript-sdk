import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldAccount = {
  /** @default 0 */
  customFieldId?: number;
  fieldValue?: string;
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldAccountSchema: Schema<FieldAccount> = s.object<FieldAccount>(
  {
    customFieldId: s.defaulted(s.int(), 0),
    fieldValue: s.optional(s.string()),
    accountId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
