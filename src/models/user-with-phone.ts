import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksUserSchema, type LinksUser } from "./links-user.js";

export type UserWithPhone = {
  username?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  signature?: unknown;
  links?: LinksUser;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userWithPhoneSchema: Schema<UserWithPhone> = s.object<UserWithPhone>(
  {
    username: s.optional(s.string()),
    firstName: s.optional(s.string()),
    lastName: s.optional(s.string()),
    email: s.optional(s.string()),
    phone: s.optional(s.string()),
    signature: s.optional(s.unknown()),
    links: s.optional(s.lazy(() => linksUserSchema)),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
