import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorSourceSchema, type ErrorSource } from "./error-source.js";

export type FailureDetail = {
  errorCode?: string;
  errorSource?: ErrorSource;
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failureDetailSchema: Schema<FailureDetail> = s.object<FailureDetail>(
  {
    errorCode: s.optional(s.string()),
    errorSource: s.optional(s.lazy(() => errorSourceSchema)),
    count: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
