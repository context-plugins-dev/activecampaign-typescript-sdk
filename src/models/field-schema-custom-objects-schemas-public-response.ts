import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { labelsSchema, type Labels } from "./labels.js";

export type FieldSchemaCustomObjectsSchemasPublicResponse = {
  id?: string;
  labels?: Labels;
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldSchemaCustomObjectsSchemasPublicResponseSchema: Schema<FieldSchemaCustomObjectsSchemasPublicResponse> =
  s.object<FieldSchemaCustomObjectsSchemasPublicResponse>(
    {
      id: s.optional(s.string()),
      labels: s.optional(s.lazy(() => labelsSchema)),
      type: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
