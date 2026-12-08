import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksFieldValueSchema, type LinksFieldValue } from "./links-field-value.js";

export type FieldValueFieldValuesResponseRetrieveAFieldvalues = {
  contact?: string;
  field?: unknown;
  value?: unknown;
  cdate?: string;
  udate?: string;
  links?: LinksFieldValue;
  id?: string;
  owner?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValueFieldValuesResponseRetrieveAFieldvaluesSchema: Schema<FieldValueFieldValuesResponseRetrieveAFieldvalues> =
  s.object<FieldValueFieldValuesResponseRetrieveAFieldvalues>(
    {
      contact: s.optional(s.string()),
      field: s.optional(s.unknown()),
      value: s.optional(s.unknown()),
      cdate: s.optional(s.string()),
      udate: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksFieldValueSchema)),
      id: s.optional(s.string()),
      owner: s.optional(s.unknown()),
    },
    { additionalProperties: s.json() },
  );
