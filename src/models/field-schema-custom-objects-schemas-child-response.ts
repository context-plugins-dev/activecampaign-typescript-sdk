import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { labelsSchema, type Labels } from "./labels.js";

export type FieldSchemaCustomObjectsSchemasChildResponse = {
  id?: string;
  labels?: Labels;
  type?: string;
  /** @default true */
  inherited?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldSchemaCustomObjectsSchemasChildResponseSchema: Schema<FieldSchemaCustomObjectsSchemasChildResponse> =
  s.object<FieldSchemaCustomObjectsSchemasChildResponse>(
    {
      id: s.optional(s.string()),
      labels: s.optional(s.lazy(() => labelsSchema)),
      type: s.optional(s.string()),
      inherited: s.defaulted(s.boolean(), true),
    },
    { additionalProperties: s.json() },
  );
