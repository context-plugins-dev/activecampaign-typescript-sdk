import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3SavedResponsesApiSchema,
  type LinksActiveCampaignApiV3SavedResponsesApi,
} from "./links-active-campaign-api-v3-saved-responses-api.js";

export type SavedResponseSavedResponsesResponseUpdateASavedResponse = {
  title?: string;
  subject?: string;
  body?: string;
  ldate?: unknown;
  lastSentUserId?: unknown;
  cdate?: string;
  mdate?: string;
  links?: LinksActiveCampaignApiV3SavedResponsesApi;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savedResponseSavedResponsesResponseUpdateASavedResponseSchema: Schema<SavedResponseSavedResponsesResponseUpdateASavedResponse> =
  s.object<SavedResponseSavedResponsesResponseUpdateASavedResponse>(
    {
      title: s.optional(s.string()),
      subject: s.optional(s.string()),
      body: s.optional(s.string()),
      ldate: s.optional(s.unknown()),
      lastSentUserId: s.optional(s.unknown()),
      cdate: s.optional(s.string()),
      mdate: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksActiveCampaignApiV3SavedResponsesApiSchema)),
      id: s.optional(s.string()),
      _keysMap: {
        lastSentUserId: "last_sent_user_id",
      },
    },
    { additionalProperties: s.json() },
  );
