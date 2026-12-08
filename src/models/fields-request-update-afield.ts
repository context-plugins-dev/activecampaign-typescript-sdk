import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldFieldsRequestSchema, type FieldFieldsRequest } from "./field-fields-request.js";

export type FieldsRequestUpdateAField = {
  field?: FieldFieldsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldsRequestUpdateAFieldSchema: Schema<FieldsRequestUpdateAField> =
  s.object<FieldsRequestUpdateAField>(
    {
      field: s.optional(s.lazy(() => fieldFieldsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
