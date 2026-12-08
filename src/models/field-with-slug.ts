import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { labelsVariantJltaybSchema, type LabelsVariantJltayb } from "./labels-variant-jltayb.js";

export type FieldWithSlug = {
  id?: string;
  slug?: string;
  labels?: LabelsVariantJltayb;
  type?: string;
  scale?: number;
  isRequired?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldWithSlugSchema: Schema<FieldWithSlug> = s.object<FieldWithSlug>(
  {
    id: s.optional(s.string()),
    slug: s.optional(s.string()),
    labels: s.optional(s.lazy(() => labelsVariantJltaybSchema)),
    type: s.optional(s.string()),
    scale: s.optional(s.int()),
    isRequired: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
