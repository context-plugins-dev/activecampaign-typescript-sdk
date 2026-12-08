import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tagActiveCampaignApiV3TagsApiSchema,
  type TagActiveCampaignApiV3TagsApi,
} from "./tag-active-campaign-api-v3-tags-api.js";

export type TagsRequest = {
  tag?: TagActiveCampaignApiV3TagsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagsRequestSchema: Schema<TagsRequest> = s.object<TagsRequest>(
  {
    tag: s.optional(s.lazy(() => tagActiveCampaignApiV3TagsApiSchema)),
  },
  { additionalProperties: s.json() },
);
