import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3SavedResponsesApiSchema,
  type LinksActiveCampaignApiV3SavedResponsesApi,
} from "./links-active-campaign-api-v3-saved-responses-api.js";

export type SavedResponseSavedResponsesResponse = {
  title?: string;
  subject?: string;
  body?: string;
  cdate?: string;
  links?: LinksActiveCampaignApiV3SavedResponsesApi;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savedResponseSavedResponsesResponseSchema: Schema<SavedResponseSavedResponsesResponse> =
  s.object<SavedResponseSavedResponsesResponse>(
    {
      title: s.optional(s.string()),
      subject: s.optional(s.string()),
      body: s.optional(s.string()),
      cdate: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksActiveCampaignApiV3SavedResponsesApiSchema)),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
