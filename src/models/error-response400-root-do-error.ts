import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailSchema, type ErrorDetail } from "./error-detail.js";

export type ErrorResponse400RootDoError = {
  errors?: ErrorDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorResponse400RootDoErrorSchema: Schema<ErrorResponse400RootDoError> =
  s.object<ErrorResponse400RootDoError>(
    {
      errors: s.optional(s.array(s.lazy(() => errorDetailSchema))),
    },
    { additionalProperties: s.json() },
  );
