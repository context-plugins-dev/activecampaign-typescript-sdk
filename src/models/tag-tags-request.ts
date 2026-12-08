import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagTagsRequest = {
  /** Name of the tag being updated */
  tag?: string;
  /** Tag-type of the tag being updated. Possible Values: template, contact */
  tagType?: string;
  /** Description of the tag being updated */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagTagsRequestSchema: Schema<TagTagsRequest> = s.object<TagTagsRequest>(
  {
    tag: s.optional(s.string()),
    tagType: s.optional(s.string()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
