import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldWithInheritedSchema, type FieldWithInherited } from "./field-with-inherited.js";
import { iconsSchema, type Icons } from "./icons.js";
import { labelsSchema, type Labels } from "./labels.js";
import {
  relationshipsWithInheritedSchema,
  type RelationshipsWithInherited,
} from "./relationships-with-inherited.js";

export type SchemaCustomObjectsSchemasFieldsResponse = {
  id?: string;
  slug?: string;
  visibility?: string;
  labels?: Labels;
  description?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  fields?: FieldWithInherited[];
  icons?: Icons;
  relationships?: RelationshipsWithInherited[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaCustomObjectsSchemasFieldsResponseSchema: Schema<SchemaCustomObjectsSchemasFieldsResponse> =
  s.object<SchemaCustomObjectsSchemasFieldsResponse>(
    {
      id: s.optional(s.string()),
      slug: s.optional(s.string()),
      visibility: s.optional(s.string()),
      labels: s.optional(s.lazy(() => labelsSchema)),
      description: s.optional(s.string()),
      createdTimestamp: s.optional(s.string()),
      updatedTimestamp: s.optional(s.string()),
      fields: s.optional(s.array(s.lazy(() => fieldWithInheritedSchema))),
      icons: s.optional(s.lazy(() => iconsSchema)),
      relationships: s.optional(s.array(s.lazy(() => relationshipsWithInheritedSchema))),
    },
    { additionalProperties: s.json() },
  );
