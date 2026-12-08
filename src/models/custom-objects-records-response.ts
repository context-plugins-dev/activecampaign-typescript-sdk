import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metaActiveCampaignApiV3CustomObjectsApiSchema,
  type MetaActiveCampaignApiV3CustomObjectsApi,
} from "./meta-active-campaign-api-v3-custom-objects-api.js";
import { recordModelSchema, type RecordModel } from "./record-model.js";

export type CustomObjectsRecordsResponse = {
  records?: RecordModel[];
  meta?: MetaActiveCampaignApiV3CustomObjectsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsRecordsResponseSchema: Schema<CustomObjectsRecordsResponse> =
  s.object<CustomObjectsRecordsResponse>(
    {
      records: s.optional(s.array(s.lazy(() => recordModelSchema))),
      meta: s.optional(s.lazy(() => metaActiveCampaignApiV3CustomObjectsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
