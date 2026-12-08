import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealDealsBulkUpdateRequestSchema,
  type DealDealsBulkUpdateRequest,
} from "./deal-deals-bulk-update-request.js";

export type DealsBulkUpdateRequest = {
  deals?: DealDealsBulkUpdateRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealsBulkUpdateRequestSchema: Schema<DealsBulkUpdateRequest> = s.object<DealsBulkUpdateRequest>(
  {
    deals: s.optional(s.array(s.lazy(() => dealDealsBulkUpdateRequestSchema))),
  },
  { additionalProperties: s.json() },
);
