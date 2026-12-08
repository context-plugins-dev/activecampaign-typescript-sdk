import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserUsersRequest = {
  /** Username. Username cannot be changed! */
  username?: string;
  /** Password. Example: 'newpassword' */
  password?: string;
  /** Email address of the user. Example: 'test@example.com' */
  email?: string;
  /** First name of the user. Example: 'FirstName' */
  firstName?: string;
  /** Last name of the user. Example: 'LastName' */
  lastName?: string;
  /** Assign to Groups */
  group?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userUsersRequestSchema: Schema<UserUsersRequest> = s.object<UserUsersRequest>(
  {
    username: s.optional(s.string()),
    password: s.optional(s.string()),
    email: s.optional(s.string()),
    firstName: s.optional(s.string()),
    lastName: s.optional(s.string()),
    group: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
