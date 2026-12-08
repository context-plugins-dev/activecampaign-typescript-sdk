import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailDoSchema, type ErrorDetailDo } from "./error-detail-do.js";

export type ErrorResponseRootDoError = {
  errors?: ErrorDetailDo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorResponseRootDoErrorSchema: Schema<ErrorResponseRootDoError> =
  s.object<ErrorResponseRootDoError>(
    {
      errors: s.optional(s.array(s.lazy(() => errorDetailDoSchema))),
    },
    { additionalProperties: s.json() },
  );
