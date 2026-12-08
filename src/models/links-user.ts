import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksUser = {
  lists?: string;
  userGroup?: string;
  dealGroupTotals?: string;
  dealGroupUsers?: string;
  configs?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksUserSchema: Schema<LinksUser> = s.object<LinksUser>(
  {
    lists: s.optional(s.string()),
    userGroup: s.optional(s.string()),
    dealGroupTotals: s.optional(s.string()),
    dealGroupUsers: s.optional(s.string()),
    configs: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
