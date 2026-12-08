import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldWithSlugSchema, type FieldWithSlug } from "./field-with-slug.js";
import { labelsVariantJltaybSchema, type LabelsVariantJltayb } from "./labels-variant-jltayb.js";
import { relationshipsSchema, type Relationships } from "./relationships.js";

export type SchemaCustomObjectsSchemasPublicRequest = {
  slug?: string;
  appId?: string;
  labels?: LabelsVariantJltayb;
  description?: string;
  fields?: FieldWithSlug[];
  relationships?: Relationships[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaCustomObjectsSchemasPublicRequestSchema: Schema<SchemaCustomObjectsSchemasPublicRequest> =
  s.object<SchemaCustomObjectsSchemasPublicRequest>(
    {
      slug: s.optional(s.string()),
      appId: s.optional(s.string()),
      labels: s.optional(s.lazy(() => labelsVariantJltaybSchema)),
      description: s.optional(s.string()),
      fields: s.optional(s.array(s.lazy(() => fieldWithSlugSchema))),
      relationships: s.optional(s.array(s.lazy(() => relationshipsSchema))),
    },
    { additionalProperties: s.json() },
  );
