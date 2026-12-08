import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksUserGroupSchema, type LinksUserGroup } from "./links-user-group.js";

export type UserGroup = {
  userid?: string;
  groupid?: string;
  links?: LinksUserGroup;
  id?: string;
  group?: string;
  user?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userGroupSchema: Schema<UserGroup> = s.object<UserGroup>(
  {
    userid: s.optional(s.string()),
    groupid: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksUserGroupSchema)),
    id: s.optional(s.string()),
    group: s.optional(s.string()),
    user: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
