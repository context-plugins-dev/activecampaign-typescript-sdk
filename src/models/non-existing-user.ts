import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorWithDetailSchema, type ErrorWithDetail } from "./error-with-detail.js";

export type NonExistingUser = {
  errors?: ErrorWithDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nonExistingUserSchema: Schema<NonExistingUser> = s.object<NonExistingUser>(
  {
    errors: s.optional(s.array(s.lazy(() => errorWithDetailSchema))),
  },
  { additionalProperties: s.json() },
);
