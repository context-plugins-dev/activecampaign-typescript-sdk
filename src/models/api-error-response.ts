import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { violationsSchema, type Violations } from "./unions/violations.js";

export type ApiErrorResponse = {
  type: string;
  title: string;
  status: number;
  detail: string;
  violations?: Violations;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiErrorResponseSchema: Schema<ApiErrorResponse> = s.object<ApiErrorResponse>(
  {
    type: s.string(),
    title: s.string(),
    status: s.int(),
    detail: s.string(),
    violations: s.optional(s.lazy(() => violationsSchema)),
  },
  { additionalProperties: s.json() },
);
