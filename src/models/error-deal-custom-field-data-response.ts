import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorDealCustomFieldDataResponse = {
  status?: string;
  title?: string;
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorDealCustomFieldDataResponseSchema: Schema<ErrorDealCustomFieldDataResponse> =
  s.object<ErrorDealCustomFieldDataResponse>(
    {
      status: s.optional(s.string()),
      title: s.optional(s.string()),
      detail: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
