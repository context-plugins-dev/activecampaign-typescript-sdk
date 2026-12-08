import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entryModelSchema, type EntryModel } from "./entry-model.js";

export type StripoPersonalizationTagsResponse = {
  type?: string;
  id?: string;
  category?: string;
  entries?: EntryModel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stripoPersonalizationTagsResponseSchema: Schema<StripoPersonalizationTagsResponse> =
  s.object<StripoPersonalizationTagsResponse>(
    {
      type: s.optional(s.string()),
      id: s.optional(s.string()),
      category: s.optional(s.string()),
      entries: s.optional(s.array(s.lazy(() => entryModelSchema))),
    },
    { additionalProperties: s.json() },
  );
