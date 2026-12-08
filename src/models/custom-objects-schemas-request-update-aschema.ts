import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  schemaCustomObjectsSchemasRequestUpdateASchemaSchema,
  type SchemaCustomObjectsSchemasRequestUpdateASchema,
} from "./schema-custom-objects-schemas-request-update-aschema.js";

export type CustomObjectsSchemasRequestUpdateASchema = {
  schema?: SchemaCustomObjectsSchemasRequestUpdateASchema;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsSchemasRequestUpdateASchemaSchema: Schema<CustomObjectsSchemasRequestUpdateASchema> =
  s.object<CustomObjectsSchemasRequestUpdateASchema>(
    {
      schema: s.optional(s.lazy(() => schemaCustomObjectsSchemasRequestUpdateASchemaSchema)),
    },
    { additionalProperties: s.json() },
  );
