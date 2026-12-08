import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldSchemaCustomObjectsSchemasPublicResponseSchema,
  type FieldSchemaCustomObjectsSchemasPublicResponse,
} from "./field-schema-custom-objects-schemas-public-response.js";
import { iconsSchema, type Icons } from "./icons.js";
import { labelsSchema, type Labels } from "./labels.js";
import {
  relationshipsWithInheritedSchema,
  type RelationshipsWithInherited,
} from "./relationships-with-inherited.js";

export type SchemaCustomObjectsSchemasPublicResponse = {
  id?: string;
  slug?: string;
  visibility?: string;
  labels?: Labels;
  description?: string;
  appId?: string;
  fields?: FieldSchemaCustomObjectsSchemasPublicResponse[];
  relationships?: RelationshipsWithInherited[];
  icons?: Icons;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaCustomObjectsSchemasPublicResponseSchema: Schema<SchemaCustomObjectsSchemasPublicResponse> =
  s.object<SchemaCustomObjectsSchemasPublicResponse>(
    {
      id: s.optional(s.string()),
      slug: s.optional(s.string()),
      visibility: s.optional(s.string()),
      labels: s.optional(s.lazy(() => labelsSchema)),
      description: s.optional(s.string()),
      appId: s.optional(s.string()),
      fields: s.optional(s.array(s.lazy(() => fieldSchemaCustomObjectsSchemasPublicResponseSchema))),
      relationships: s.optional(s.array(s.lazy(() => relationshipsWithInheritedSchema))),
      icons: s.optional(s.lazy(() => iconsSchema)),
    },
    { additionalProperties: s.json() },
  );
