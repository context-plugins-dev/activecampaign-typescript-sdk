import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldRelFieldRelsResponseSchema,
  type FieldRelFieldRelsResponse,
} from "./field-rel-field-rels-response.js";

export type FieldRelsResponse = {
  fieldRel?: FieldRelFieldRelsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldRelsResponseSchema: Schema<FieldRelsResponse> = s.object<FieldRelsResponse>(
  {
    fieldRel: s.optional(s.lazy(() => fieldRelFieldRelsResponseSchema)),
  },
  { additionalProperties: s.json() },
);
