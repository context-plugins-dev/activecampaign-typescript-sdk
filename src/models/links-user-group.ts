import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksUserGroup = {
  group?: string;
  user?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksUserGroupSchema: Schema<LinksUserGroup> = s.object<LinksUserGroup>(
  {
    group: s.optional(s.string()),
    user: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
