import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3TagsApiSchema,
  type LinksActiveCampaignApiV3TagsApi,
} from "./links-active-campaign-api-v3-tags-api.js";

export type TagTagsResponse = {
  tag?: string;
  description?: string;
  tagType?: string;
  cdate?: string;
  links?: LinksActiveCampaignApiV3TagsApi;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagTagsResponseSchema: Schema<TagTagsResponse> = s.object<TagTagsResponse>(
  {
    tag: s.optional(s.string()),
    description: s.optional(s.string()),
    tagType: s.optional(s.string()),
    cdate: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksActiveCampaignApiV3TagsApiSchema)),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
