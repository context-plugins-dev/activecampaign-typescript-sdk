import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldWithSlugSchema, type FieldWithSlug } from "./field-with-slug.js";
import { labelsSchemaSchema, type LabelsSchema } from "./labels-schema.js";
import { relationshipSchemaSchema, type RelationshipSchema } from "./relationship-schema.js";

export type SchemaCustomObjectsSchemasRequest = {
  slug?: string;
  labels?: LabelsSchema;
  /** Description of the Schema */
  description?: string;
  /** List of Schema fields */
  fields?: FieldWithSlug[];
  relationships?: RelationshipSchema[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaCustomObjectsSchemasRequestSchema: Schema<SchemaCustomObjectsSchemasRequest> =
  s.object<SchemaCustomObjectsSchemasRequest>(
    {
      slug: s.optional(s.string()),
      labels: s.optional(s.lazy(() => labelsSchemaSchema)),
      description: s.optional(s.string()),
      fields: s.optional(s.array(s.lazy(() => fieldWithSlugSchema))),
      relationships: s.optional(s.array(s.lazy(() => relationshipSchemaSchema))),
    },
    { additionalProperties: s.json() },
  );
