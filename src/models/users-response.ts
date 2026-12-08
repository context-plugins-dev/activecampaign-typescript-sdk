import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userUsersResponseSchema, type UserUsersResponse } from "./user-users-response.js";

export type UsersResponse = {
  user?: UserUsersResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersResponseSchema: Schema<UsersResponse> = s.object<UsersResponse>(
  {
    user: s.optional(s.lazy(() => userUsersResponseSchema)),
  },
  { additionalProperties: s.json() },
);
