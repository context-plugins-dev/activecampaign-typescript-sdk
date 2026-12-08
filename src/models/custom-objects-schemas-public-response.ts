import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  schemaCustomObjectsSchemasPublicResponseSchema,
  type SchemaCustomObjectsSchemasPublicResponse,
} from "./schema-custom-objects-schemas-public-response.js";

export type CustomObjectsSchemasPublicResponse = {
  schema?: SchemaCustomObjectsSchemasPublicResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsSchemasPublicResponseSchema: Schema<CustomObjectsSchemasPublicResponse> =
  s.object<CustomObjectsSchemasPublicResponse>(
    {
      schema: s.optional(s.lazy(() => schemaCustomObjectsSchemasPublicResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
