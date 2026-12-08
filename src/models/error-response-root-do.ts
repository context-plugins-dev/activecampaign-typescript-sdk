import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailDoSchema, type ErrorDetailDo } from "./error-detail-do.js";

export type ErrorResponseRootDo = {
  errors?: ErrorDetailDo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorResponseRootDoSchema: Schema<ErrorResponseRootDo> = s.object<ErrorResponseRootDo>(
  {
    errors: s.optional(s.array(s.lazy(() => errorDetailDoSchema))),
  },
  { additionalProperties: s.json() },
);
