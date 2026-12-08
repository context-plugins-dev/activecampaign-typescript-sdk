import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldWithValueWithValueAsNumber = {
  id?: string;
  /** @default 0 */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldWithValueWithValueAsNumberSchema: Schema<FieldWithValueWithValueAsNumber> =
  s.object<FieldWithValueWithValueAsNumber>(
    {
      id: s.optional(s.string()),
      value: s.defaulted(s.int(), 0),
    },
    { additionalProperties: s.json() },
  );
