import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailSchema, type ErrorDetail } from "./error-detail.js";

export type ErrorResponse404RootDo = {
  errors?: ErrorDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorResponse404RootDoSchema: Schema<ErrorResponse404RootDo> = s.object<ErrorResponse404RootDo>(
  {
    errors: s.optional(s.array(s.lazy(() => errorDetailSchema))),
  },
  { additionalProperties: s.json() },
);
