import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userGroupSchema, type UserGroup } from "./user-group.js";
import {
  userUsersResponseUpdateUserSchema,
  type UserUsersResponseUpdateUser,
} from "./user-users-response-update-user.js";

export type UsersResponseUpdateUser = {
  userGroups?: UserGroup[];
  user?: UserUsersResponseUpdateUser;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersResponseUpdateUserSchema: Schema<UsersResponseUpdateUser> =
  s.object<UsersResponseUpdateUser>(
    {
      userGroups: s.optional(s.array(s.lazy(() => userGroupSchema))),
      user: s.optional(s.lazy(() => userUsersResponseUpdateUserSchema)),
    },
    { additionalProperties: s.json() },
  );
