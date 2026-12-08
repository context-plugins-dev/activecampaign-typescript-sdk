import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LabelsSchema = {
  /** Singular label for Schema */
  singular?: string;
  /** Plural label for Schema */
  plural?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const labelsSchemaSchema: Schema<LabelsSchema> = s.object<LabelsSchema>(
  {
    singular: s.optional(s.string()),
    plural: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
