import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ArrayAccountCustomFieldDataBulkUpdateRequest = {
  /** ID of the dealCustomFieldData to update */
  id: number;
  /**
   * Values for the field. (For currency field only, this needs to be in cents: eg, 10050 = 100.5)
   */
  fieldValue: string;
  /** Currency code for the money value */
  fieldCurrency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const arrayAccountCustomFieldDataBulkUpdateRequestSchema: Schema<ArrayAccountCustomFieldDataBulkUpdateRequest> =
  s.object<ArrayAccountCustomFieldDataBulkUpdateRequest>(
    {
      id: s.int(),
      fieldValue: s.string(),
      fieldCurrency: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
