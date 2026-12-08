import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagTagsRequestSchema, type TagTagsRequest } from "./tag-tags-request.js";

export type TagsRequestUpdateATag = {
  tag?: TagTagsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagsRequestUpdateATagSchema: Schema<TagsRequestUpdateATag> = s.object<TagsRequestUpdateATag>(
  {
    tag: s.optional(s.lazy(() => tagTagsRequestSchema)),
  },
  { additionalProperties: s.json() },
);
