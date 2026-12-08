import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userWithPhoneSchema, type UserWithPhone } from "./user-with-phone.js";

export type UsersMeResponse = {
  user?: UserWithPhone;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersMeResponseSchema: Schema<UsersMeResponse> = s.object<UsersMeResponse>(
  {
    user: s.optional(s.lazy(() => userWithPhoneSchema)),
  },
  { additionalProperties: s.json() },
);
