import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { labelsVariantJltaybSchema, type LabelsVariantJltayb } from "./labels-variant-jltayb.js";

export type RelationshipSchema = {
  id?: string;
  labels?: LabelsVariantJltayb;
  description?: string;
  namespace?: string;
  hasMany?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationshipSchemaSchema: Schema<RelationshipSchema> = s.object<RelationshipSchema>(
  {
    id: s.optional(s.string()),
    labels: s.optional(s.lazy(() => labelsVariantJltaybSchema)),
    description: s.optional(s.string()),
    namespace: s.optional(s.string()),
    hasMany: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
