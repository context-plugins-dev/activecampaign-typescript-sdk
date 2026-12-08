import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { labelsSchema, type Labels } from "./labels.js";

export type RelationshipsWithInherited = {
  id?: string;
  labels?: Labels;
  description?: string;
  namespace?: string;
  /** @default true */
  hasMany?: boolean;
  /** @default true */
  inherited?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationshipsWithInheritedSchema: Schema<RelationshipsWithInherited> =
  s.object<RelationshipsWithInherited>(
    {
      id: s.optional(s.string()),
      labels: s.optional(s.lazy(() => labelsSchema)),
      description: s.optional(s.string()),
      namespace: s.optional(s.string()),
      hasMany: s.defaulted(s.boolean(), true),
      inherited: s.defaulted(s.boolean(), true),
    },
    { additionalProperties: s.json() },
  );
