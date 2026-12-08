import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tagTagsResponseRetrieveATagSchema,
  type TagTagsResponseRetrieveATag,
} from "./tag-tags-response-retrieve-atag.js";

export type TagsResponseRetrieveATag = {
  tag?: TagTagsResponseRetrieveATag;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagsResponseRetrieveATagSchema: Schema<TagsResponseRetrieveATag> =
  s.object<TagsResponseRetrieveATag>(
    {
      tag: s.optional(s.lazy(() => tagTagsResponseRetrieveATagSchema)),
    },
    { additionalProperties: s.json() },
  );
