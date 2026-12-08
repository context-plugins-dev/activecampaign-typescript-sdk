import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DealDealsBulkUpdateRequest = {
  /** id of the Deal */
  id?: string;
  /** id of the Deal's Owner */
  ownerId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealDealsBulkUpdateRequestSchema: Schema<DealDealsBulkUpdateRequest> =
  s.object<DealDealsBulkUpdateRequest>(
    {
      id: s.optional(s.string()),
      ownerId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
