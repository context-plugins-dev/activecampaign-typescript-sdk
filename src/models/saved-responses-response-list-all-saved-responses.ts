import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";
import { savedResponseWithLdateSchema, type SavedResponseWithLdate } from "./saved-response-with-ldate.js";

export type SavedResponsesResponseListAllSavedResponses = {
  savedResponses?: SavedResponseWithLdate[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savedResponsesResponseListAllSavedResponsesSchema: Schema<SavedResponsesResponseListAllSavedResponses> =
  s.object<SavedResponsesResponseListAllSavedResponses>(
    {
      savedResponses: s.optional(s.array(s.lazy(() => savedResponseWithLdateSchema))),
      meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
