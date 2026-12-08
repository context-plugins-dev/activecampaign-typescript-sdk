import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldOptionSchema, type FieldOption } from "./field-option.js";

export type FieldOptionBulkResponse = {
  fieldOptions?: FieldOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldOptionBulkResponseSchema: Schema<FieldOptionBulkResponse> =
  s.object<FieldOptionBulkResponse>(
    {
      fieldOptions: s.optional(s.array(s.lazy(() => fieldOptionSchema))),
    },
    { additionalProperties: s.json() },
  );
