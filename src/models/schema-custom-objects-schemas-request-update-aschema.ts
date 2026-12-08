import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldWithValueSchema, type FieldWithValue } from "./field-with-value.js";
import { iconsSchemaSchema, type IconsSchema } from "./icons-schema.js";
import { labelsSchemaSchema, type LabelsSchema } from "./labels-schema.js";
import { relationshipsSchema, type Relationships } from "./relationships.js";

export type SchemaCustomObjectsSchemasRequestUpdateASchema = {
  slug?: string;
  labels?: LabelsSchema;
  /** Text description of the Schema */
  description?: string;
  appId?: string;
  fields?: FieldWithValue[];
  icons?: IconsSchema;
  relationships?: Relationships;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaCustomObjectsSchemasRequestUpdateASchemaSchema: Schema<SchemaCustomObjectsSchemasRequestUpdateASchema> =
  s.object<SchemaCustomObjectsSchemasRequestUpdateASchema>(
    {
      slug: s.optional(s.string()),
      labels: s.optional(s.lazy(() => labelsSchemaSchema)),
      description: s.optional(s.string()),
      appId: s.optional(s.string()),
      fields: s.optional(s.array(s.lazy(() => fieldWithValueSchema))),
      icons: s.optional(s.lazy(() => iconsSchemaSchema)),
      relationships: s.optional(s.lazy(() => relationshipsSchema)),
    },
    { additionalProperties: s.json() },
  );
