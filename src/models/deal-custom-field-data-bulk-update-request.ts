import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  arrayDealCustomFieldDataBulkUpdateRequestSchema,
  type ArrayDealCustomFieldDataBulkUpdateRequest,
} from "./array-deal-custom-field-data-bulk-update-request.js";

export type DealCustomFieldDataBulkUpdateRequest = {
  array?: ArrayDealCustomFieldDataBulkUpdateRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealCustomFieldDataBulkUpdateRequestSchema: Schema<DealCustomFieldDataBulkUpdateRequest> =
  s.object<DealCustomFieldDataBulkUpdateRequest>(
    {
      array: s.optional(s.lazy(() => arrayDealCustomFieldDataBulkUpdateRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
