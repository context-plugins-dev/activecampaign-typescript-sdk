import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LabelsVariantJltayb = {
  /** human-readable singular name */
  singular?: string;
  /** human-readable plural name */
  plural?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const labelsVariantJltaybSchema: Schema<LabelsVariantJltayb> = s.object<LabelsVariantJltayb>(
  {
    singular: s.optional(s.string()),
    plural: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
