import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldRel = {
  field?: string;
  relid?: string;
  dorder?: string;
  cdate?: string;
  links?: unknown[];
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldRelSchema: Schema<FieldRel> = s.object<FieldRel>(
  {
    field: s.optional(s.string()),
    relid: s.optional(s.string()),
    dorder: s.optional(s.string()),
    cdate: s.optional(s.string()),
    links: s.optional(s.array(s.unknown())),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
