import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksFieldValueSchema, type LinksFieldValue } from "./links-field-value.js";

export type FieldValueWithCdate = {
  /** @default 0 */
  contact?: number;
  /** @default 0 */
  field?: number;
  value?: string;
  cdate?: string;
  udate?: string;
  links?: LinksFieldValue;
  /** @default 0 */
  owner?: number;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValueWithCdateSchema: Schema<FieldValueWithCdate> = s.object<FieldValueWithCdate>(
  {
    contact: s.defaulted(s.int(), 0),
    field: s.defaulted(s.int(), 0),
    value: s.optional(s.string()),
    cdate: s.optional(s.string()),
    udate: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksFieldValueSchema)),
    owner: s.defaulted(s.int(), 0),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
