import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorActiveCampaignApiV3CustomObjectsApiSchema,
  type ErrorActiveCampaignApiV3CustomObjectsApi,
} from "./error-active-campaign-api-v3-custom-objects-api.js";

export type CustomObjectsRecords422ErrorCreateOrUpdateRecord = {
  errors?: ErrorActiveCampaignApiV3CustomObjectsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsRecords422ErrorCreateOrUpdateRecordSchema: Schema<CustomObjectsRecords422ErrorCreateOrUpdateRecord> =
  s.object<CustomObjectsRecords422ErrorCreateOrUpdateRecord>(
    {
      errors: s.optional(s.array(s.lazy(() => errorActiveCampaignApiV3CustomObjectsApiSchema))),
    },
    { additionalProperties: s.json() },
  );
