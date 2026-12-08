import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { labelsSchema, type Labels } from "./labels.js";

export type FieldSchema = {
  id?: string;
  labels?: Labels;
  description?: string;
  /** @default true */
  isRequired?: boolean;
  origin?: string;
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldSchemaSchema: Schema<FieldSchema> = s.object<FieldSchema>(
  {
    id: s.optional(s.string()),
    labels: s.optional(s.lazy(() => labelsSchema)),
    description: s.optional(s.string()),
    isRequired: s.defaulted(s.boolean(), true),
    origin: s.optional(s.string()),
    type: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
