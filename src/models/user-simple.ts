import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserSimple = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  account: number | null;
  profileImage: string | null;
  dateJoined: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const userSimpleProperties: s.Shape<UserSimple> = {
  id: s.int(),
  firstName: s.string(),
  lastName: s.string(),
  email: s.string(),
  account: s.nullable(s.int()),
  profileImage: s.nullable(s.string()),
  dateJoined: s.dateTime(),
  _keysMap: {
    firstName: "first_name",
    lastName: "last_name",
    profileImage: "profile_image",
    dateJoined: "date_joined",
  },
};

export const userSimpleInternalSchema: Schema<UserSimple> = s.object<UserSimple>(userSimpleProperties, {
  additionalProperties: s.json(),
});

export const userSimpleSchema: Schema<UserSimple> = s.lazySchema(() =>
  s.object<UserSimple>(
    {
      ...userSimpleProperties,
      email: s.string().check(s.email()),
      profileImage: s.nullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
