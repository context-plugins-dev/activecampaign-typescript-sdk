import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { labelsSchema, type Labels } from "./labels.js";

export type FieldWithInherited = {
  id?: string;
  labels?: Labels;
  type?: string;
  /** @default true */
  required?: boolean;
  /** @default 0 */
  scale?: number;
  /** @default true */
  inherited?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldWithInheritedSchema: Schema<FieldWithInherited> = s.object<FieldWithInherited>(
  {
    id: s.optional(s.string()),
    labels: s.optional(s.lazy(() => labelsSchema)),
    type: s.optional(s.string()),
    required: s.defaulted(s.boolean(), true),
    scale: s.defaulted(s.int(), 0),
    inherited: s.defaulted(s.boolean(), true),
  },
  { additionalProperties: s.json() },
);
