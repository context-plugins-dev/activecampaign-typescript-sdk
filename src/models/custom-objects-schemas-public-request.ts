import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  schemaCustomObjectsSchemasPublicRequestSchema,
  type SchemaCustomObjectsSchemasPublicRequest,
} from "./schema-custom-objects-schemas-public-request.js";

export type CustomObjectsSchemasPublicRequest = {
  schema?: SchemaCustomObjectsSchemasPublicRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsSchemasPublicRequestSchema: Schema<CustomObjectsSchemasPublicRequest> =
  s.object<CustomObjectsSchemasPublicRequest>(
    {
      schema: s.optional(s.lazy(() => schemaCustomObjectsSchemasPublicRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
