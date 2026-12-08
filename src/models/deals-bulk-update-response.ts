import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DealsBulkUpdateResponse = {
  success?: string[];
  nochange?: string[];
  failed?: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealsBulkUpdateResponseSchema: Schema<DealsBulkUpdateResponse> =
  s.object<DealsBulkUpdateResponse>(
    {
      success: s.optional(s.array(s.string())),
      nochange: s.optional(s.array(s.string())),
      failed: s.optional(s.array(s.unknown())),
    },
    { additionalProperties: s.json() },
  );
