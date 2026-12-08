import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactActiveCampaignApiV3OtherApiSchema,
  type ContactActiveCampaignApiV3OtherApi,
} from "./contact-active-campaign-api-v3-other-api.js";

export type TrackingLogsContactResponse = {
  contact?: ContactActiveCampaignApiV3OtherApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trackingLogsContactResponseSchema: Schema<TrackingLogsContactResponse> =
  s.object<TrackingLogsContactResponse>(
    {
      contact: s.optional(s.lazy(() => contactActiveCampaignApiV3OtherApiSchema)),
    },
    { additionalProperties: s.json() },
  );
