import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  schemaCustomObjectsSchemasChildResponseSchema,
  type SchemaCustomObjectsSchemasChildResponse,
} from "./schema-custom-objects-schemas-child-response.js";

export type CustomObjectsSchemasChildResponse = {
  schema?: SchemaCustomObjectsSchemasChildResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsSchemasChildResponseSchema: Schema<CustomObjectsSchemasChildResponse> =
  s.object<CustomObjectsSchemasChildResponse>(
    {
      schema: s.optional(s.lazy(() => schemaCustomObjectsSchemasChildResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
