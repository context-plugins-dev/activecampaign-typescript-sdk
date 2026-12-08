import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksFieldOptionSchema, type LinksFieldOption } from "./links-field-option.js";

export type FieldOption = {
  /** @default 0 */
  orderid?: number;
  value?: string;
  label?: string;
  /** @default 0 */
  isdefault?: number;
  field?: string;
  cdate?: string;
  udate?: string;
  links?: LinksFieldOption;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldOptionSchema: Schema<FieldOption> = s.object<FieldOption>(
  {
    orderid: s.defaulted(s.int(), 0),
    value: s.optional(s.string()),
    label: s.optional(s.string()),
    isdefault: s.defaulted(s.int(), 0),
    field: s.optional(s.string()),
    cdate: s.optional(s.string()),
    udate: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksFieldOptionSchema)),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
