import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldFieldsResponseRetrieveACustomFieldContactSchema,
  type FieldFieldsResponseRetrieveACustomFieldContact,
} from "./field-fields-response-retrieve-acustom-field-contact.js";
import { fieldRelSchema, type FieldRel } from "./field-rel.js";

export type FieldsResponseRetrieveACustomFieldContact = {
  fieldOptions?: unknown[];
  fieldRels?: FieldRel[];
  field?: FieldFieldsResponseRetrieveACustomFieldContact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldsResponseRetrieveACustomFieldContactSchema: Schema<FieldsResponseRetrieveACustomFieldContact> =
  s.object<FieldsResponseRetrieveACustomFieldContact>(
    {
      fieldOptions: s.optional(s.array(s.unknown())),
      fieldRels: s.optional(s.array(s.lazy(() => fieldRelSchema))),
      field: s.optional(s.lazy(() => fieldFieldsResponseRetrieveACustomFieldContactSchema)),
    },
    { additionalProperties: s.json() },
  );
