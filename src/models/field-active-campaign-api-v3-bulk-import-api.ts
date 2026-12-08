import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldActiveCampaignApiV3BulkImportApi = {
  /**
   * The ID of the custom field. Custom fields must be referenced by the ID that ActiveCampaign
   * assigns to them. You can retrieve the ID number for a custom field by using the "List all
   * custom fields" API call.
   */
  id: number;
  /**
   * The value of the custom field. Multiple values may be populated for multi-value fields by
   * separating the different values by the double-pipe delimiter (“||”).
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldActiveCampaignApiV3BulkImportApiSchema: Schema<FieldActiveCampaignApiV3BulkImportApi> =
  s.object<FieldActiveCampaignApiV3BulkImportApi>(
    {
      id: s.int(),
      value: s.string(),
    },
    { additionalProperties: s.json() },
  );
