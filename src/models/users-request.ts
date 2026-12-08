import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userSchema, type User } from "./user.js";

export type UsersRequest = {
  user?: User;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersRequestSchema: Schema<UsersRequest> = s.object<UsersRequest>(
  {
    user: s.optional(s.lazy(() => userSchema)),
  },
  { additionalProperties: s.json() },
);
