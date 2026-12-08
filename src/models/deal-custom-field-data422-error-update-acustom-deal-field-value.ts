import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorWithDetailWithoutStatusSchema,
  type ErrorWithDetailWithoutStatus,
} from "./error-with-detail-without-status.js";

export type DealCustomFieldData422ErrorUpdateACustomDealFieldValue = {
  errors?: ErrorWithDetailWithoutStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealCustomFieldData422ErrorUpdateACustomDealFieldValueSchema: Schema<DealCustomFieldData422ErrorUpdateACustomDealFieldValue> =
  s.object<DealCustomFieldData422ErrorUpdateACustomDealFieldValue>(
    {
      errors: s.optional(s.array(s.lazy(() => errorWithDetailWithoutStatusSchema))),
    },
    { additionalProperties: s.json() },
  );
