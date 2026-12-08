import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userUsersRequestSchema, type UserUsersRequest } from "./user-users-request.js";

export type UsersRequestUpdateUser = {
  user?: UserUsersRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersRequestUpdateUserSchema: Schema<UsersRequestUpdateUser> = s.object<UsersRequestUpdateUser>(
  {
    user: s.optional(s.lazy(() => userUsersRequestSchema)),
  },
  { additionalProperties: s.json() },
);
