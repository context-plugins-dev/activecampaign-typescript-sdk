import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  schemaCustomObjectsSchemasResponseSchema,
  type SchemaCustomObjectsSchemasResponse,
} from "./schema-custom-objects-schemas-response.js";

export type CustomObjectsSchemasResponseUpdateASchema = {
  schema?: SchemaCustomObjectsSchemasResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsSchemasResponseUpdateASchemaSchema: Schema<CustomObjectsSchemasResponseUpdateASchema> =
  s.object<CustomObjectsSchemasResponseUpdateASchema>(
    {
      schema: s.optional(s.lazy(() => schemaCustomObjectsSchemasResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
