import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagTagsResponseSchema, type TagTagsResponse } from "./tag-tags-response.js";

export type TagsResponse = {
  tag?: TagTagsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagsResponseSchema: Schema<TagsResponse> = s.object<TagsResponse>(
  {
    tag: s.optional(s.lazy(() => tagTagsResponseSchema)),
  },
  { additionalProperties: s.json() },
);
