import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  schemaCustomObjectsSchemasFieldsResponseSchema,
  type SchemaCustomObjectsSchemasFieldsResponse,
} from "./schema-custom-objects-schemas-fields-response.js";

export type CustomObjectsSchemasFieldsResponse = {
  schema?: SchemaCustomObjectsSchemasFieldsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsSchemasFieldsResponseSchema: Schema<CustomObjectsSchemasFieldsResponse> =
  s.object<CustomObjectsSchemasFieldsResponse>(
    {
      schema: s.optional(s.lazy(() => schemaCustomObjectsSchemasFieldsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
