import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorSourceSchema, type ErrorSource } from "./error-source.js";

export type Details = {
  errorCode?: string;
  errorSource?: ErrorSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detailsSchema: Schema<Details> = s.object<Details>(
  {
    errorCode: s.optional(s.string()),
    errorSource: s.optional(s.lazy(() => errorSourceSchema)),
  },
  { additionalProperties: s.json() },
);
