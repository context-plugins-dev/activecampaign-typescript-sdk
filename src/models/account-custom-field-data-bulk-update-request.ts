import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  arrayAccountCustomFieldDataBulkUpdateRequestSchema,
  type ArrayAccountCustomFieldDataBulkUpdateRequest,
} from "./array-account-custom-field-data-bulk-update-request.js";

export type AccountCustomFieldDataBulkUpdateRequest = {
  array?: ArrayAccountCustomFieldDataBulkUpdateRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldDataBulkUpdateRequestSchema: Schema<AccountCustomFieldDataBulkUpdateRequest> =
  s.object<AccountCustomFieldDataBulkUpdateRequest>(
    {
      array: s.optional(s.lazy(() => arrayAccountCustomFieldDataBulkUpdateRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
