import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorWithStatusSchema, type ErrorWithStatus } from "./error-with-status.js";

export type DealCustomFieldMeta404Error = {
  errors?: ErrorWithStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealCustomFieldMeta404ErrorSchema: Schema<DealCustomFieldMeta404Error> =
  s.object<DealCustomFieldMeta404Error>(
    {
      errors: s.optional(s.array(s.lazy(() => errorWithStatusSchema))),
    },
    { additionalProperties: s.json() },
  );
