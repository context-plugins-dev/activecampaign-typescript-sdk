import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagActiveCampaignApiV3TagsApi = {
  /** Name of the new tag */
  tag?: string;
  /** Tag-type of the new tag. Possible Values: template, contact */
  tagType?: string;
  /** Description of the new tag */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagActiveCampaignApiV3TagsApiSchema: Schema<TagActiveCampaignApiV3TagsApi> =
  s.object<TagActiveCampaignApiV3TagsApi>(
    {
      tag: s.optional(s.string()),
      tagType: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
