import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSchemaSchema, type FieldSchema } from "./field-schema.js";
import { iconsSchema, type Icons } from "./icons.js";
import { labelsSchema, type Labels } from "./labels.js";
import { relationshipsSchemaSchema, type RelationshipsSchema } from "./relationships-schema.js";

export type SchemaCustomObjectsSchemasResponse = {
  id?: string;
  slug?: string;
  labels?: Labels;
  description?: string;
  appId?: string;
  fields?: FieldSchema[];
  icons?: Icons;
  relationships?: RelationshipsSchema[];
  createdTimestamp?: string;
  updatedTimestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaCustomObjectsSchemasResponseSchema: Schema<SchemaCustomObjectsSchemasResponse> =
  s.object<SchemaCustomObjectsSchemasResponse>(
    {
      id: s.optional(s.string()),
      slug: s.optional(s.string()),
      labels: s.optional(s.lazy(() => labelsSchema)),
      description: s.optional(s.string()),
      appId: s.optional(s.string()),
      fields: s.optional(s.array(s.lazy(() => fieldSchemaSchema))),
      icons: s.optional(s.lazy(() => iconsSchema)),
      relationships: s.optional(s.array(s.lazy(() => relationshipsSchemaSchema))),
      createdTimestamp: s.optional(s.string()),
      updatedTimestamp: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
