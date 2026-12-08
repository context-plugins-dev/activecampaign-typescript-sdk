import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  schemaCustomObjectsSchemasRequestSchema,
  type SchemaCustomObjectsSchemasRequest,
} from "./schema-custom-objects-schemas-request.js";

export type CustomObjectsSchemasRequest = {
  schema?: SchemaCustomObjectsSchemasRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsSchemasRequestSchema: Schema<CustomObjectsSchemasRequest> =
  s.object<CustomObjectsSchemasRequest>(
    {
      schema: s.optional(s.lazy(() => schemaCustomObjectsSchemasRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
