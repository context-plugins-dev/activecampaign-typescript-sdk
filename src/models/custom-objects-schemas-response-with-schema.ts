import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaModelSchema, type SchemaModel } from "./schema-model.js";

export type CustomObjectsSchemasResponseWithSchema = {
  schema?: SchemaModel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsSchemasResponseWithSchemaSchema: Schema<CustomObjectsSchemasResponseWithSchema> =
  s.object<CustomObjectsSchemasResponseWithSchema>(
    {
      schema: s.optional(s.lazy(() => schemaModelSchema)),
    },
    { additionalProperties: s.json() },
  );
