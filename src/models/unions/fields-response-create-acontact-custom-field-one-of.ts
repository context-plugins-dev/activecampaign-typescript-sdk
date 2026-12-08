import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  fieldsResponseCreateAContactCustomFieldSchema,
  type FieldsResponseCreateAContactCustomField,
} from "../fields-response-create-acontact-custom-field.js";

export type FieldsResponseCreateAContactCustomFieldOneOf = FieldsResponseCreateAContactCustomField;

export const fieldsResponseCreateAContactCustomFieldOneOfSchema: Schema<FieldsResponseCreateAContactCustomFieldOneOf> =
  s.of<FieldsResponseCreateAContactCustomFieldOneOf>(
    s.union([s.lazy(() => fieldsResponseCreateAContactCustomFieldSchema)]),
  );
