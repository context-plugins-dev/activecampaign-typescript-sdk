import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";
import { tagTagsResponseSchema, type TagTagsResponse } from "./tag-tags-response.js";

export type TagsResponseRetrieveAllTags = {
  tags?: TagTagsResponse[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagsResponseRetrieveAllTagsSchema: Schema<TagsResponseRetrieveAllTags> =
  s.object<TagsResponseRetrieveAllTags>(
    {
      tags: s.optional(s.array(s.lazy(() => tagTagsResponseSchema))),
      meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
