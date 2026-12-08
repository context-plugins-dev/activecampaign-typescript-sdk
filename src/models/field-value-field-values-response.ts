import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksFieldValueSchema, type LinksFieldValue } from "./links-field-value.js";

export type FieldValueFieldValuesResponse = {
  contact?: string;
  field?: string;
  value?: string;
  cdate?: string;
  udate?: string;
  links?: LinksFieldValue;
  id?: string;
  owner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValueFieldValuesResponseSchema: Schema<FieldValueFieldValuesResponse> =
  s.object<FieldValueFieldValuesResponse>(
    {
      contact: s.optional(s.string()),
      field: s.optional(s.string()),
      value: s.optional(s.string()),
      cdate: s.optional(s.string()),
      udate: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksFieldValueSchema)),
      id: s.optional(s.string()),
      owner: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
