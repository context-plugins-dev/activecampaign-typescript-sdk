import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldRelFieldRelsRequestSchema,
  type FieldRelFieldRelsRequest,
} from "./field-rel-field-rels-request.js";

export type FieldRelsRequest = {
  fieldRel?: FieldRelFieldRelsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldRelsRequestSchema: Schema<FieldRelsRequest> = s.object<FieldRelsRequest>(
  {
    fieldRel: s.optional(s.lazy(() => fieldRelFieldRelsRequestSchema)),
  },
  { additionalProperties: s.json() },
);
