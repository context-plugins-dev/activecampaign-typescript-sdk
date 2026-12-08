import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorWithStatusSchema, type ErrorWithStatus } from "./error-with-status.js";

export type DealCustomFieldMeta404ErrorModel = {
  errors?: ErrorWithStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealCustomFieldMeta404ErrorModelSchema: Schema<DealCustomFieldMeta404ErrorModel> =
  s.object<DealCustomFieldMeta404ErrorModel>(
    {
      errors: s.optional(s.array(s.lazy(() => errorWithStatusSchema))),
    },
    { additionalProperties: s.json() },
  );
