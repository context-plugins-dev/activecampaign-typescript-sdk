import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldSchemaCustomObjectsSchemasChildResponseSchema,
  type FieldSchemaCustomObjectsSchemasChildResponse,
} from "./field-schema-custom-objects-schemas-child-response.js";
import { iconsSchema, type Icons } from "./icons.js";
import { labelsSchema, type Labels } from "./labels.js";
import {
  relationshipsSchemaCustomObjectsSchemasChildResponseSchema,
  type RelationshipsSchemaCustomObjectsSchemasChildResponse,
} from "./relationships-schema-custom-objects-schemas-child-response.js";

export type SchemaCustomObjectsSchemasChildResponse = {
  id?: string;
  parentId?: string;
  slug?: string;
  appId?: string;
  visibility?: string;
  labels?: Labels;
  description?: string;
  fields?: FieldSchemaCustomObjectsSchemasChildResponse[];
  relationships?: RelationshipsSchemaCustomObjectsSchemasChildResponse[];
  icons?: Icons;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaCustomObjectsSchemasChildResponseSchema: Schema<SchemaCustomObjectsSchemasChildResponse> =
  s.object<SchemaCustomObjectsSchemasChildResponse>(
    {
      id: s.optional(s.string()),
      parentId: s.optional(s.string()),
      slug: s.optional(s.string()),
      appId: s.optional(s.string()),
      visibility: s.optional(s.string()),
      labels: s.optional(s.lazy(() => labelsSchema)),
      description: s.optional(s.string()),
      fields: s.optional(s.array(s.lazy(() => fieldSchemaCustomObjectsSchemasChildResponseSchema))),
      relationships: s.optional(
        s.array(s.lazy(() => relationshipsSchemaCustomObjectsSchemasChildResponseSchema)),
      ),
      icons: s.optional(s.lazy(() => iconsSchema)),
    },
    { additionalProperties: s.json() },
  );
