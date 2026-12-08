import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SimpleUser = {
  firstName?: string;
  lastName?: string;
  email: string;
  id: number;
  profileImage?: string | null;
  role?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const simpleUserProperties: s.Shape<SimpleUser> = {
  firstName: s.optional(s.string()),
  lastName: s.optional(s.string()),
  email: s.string(),
  id: s.int(),
  profileImage: s.optionalNullable(s.string()),
  role: s.optionalNullable(s.int()),
  _keysMap: {
    firstName: "first_name",
    lastName: "last_name",
    profileImage: "profile_image",
  },
};

export const simpleUserInternalSchema: Schema<SimpleUser> = s.object<SimpleUser>(simpleUserProperties, {
  additionalProperties: s.json(),
});

export const simpleUserSchema: Schema<SimpleUser> = s.lazySchema(() =>
  s.object<SimpleUser>(
    {
      ...simpleUserProperties,
      firstName: s.optional(s.string().check(s.maxLength(150))),
      lastName: s.optional(s.string().check(s.maxLength(150))),
      email: s.string().check(s.maxLength(254), s.email()),
      profileImage: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
