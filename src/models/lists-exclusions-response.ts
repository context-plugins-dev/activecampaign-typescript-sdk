import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListsExclusionsResponse = {
  id?: string;
  matchPhrase?: string;
  matchType?: string;
  channel?: string;
  /** @default true */
  hidden?: boolean;
  lists?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listsExclusionsResponseSchema: Schema<ListsExclusionsResponse> =
  s.object<ListsExclusionsResponse>(
    {
      id: s.optional(s.string()),
      matchPhrase: s.optional(s.string()),
      matchType: s.optional(s.string()),
      channel: s.optional(s.string()),
      hidden: s.defaulted(s.boolean(), true),
      lists: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
