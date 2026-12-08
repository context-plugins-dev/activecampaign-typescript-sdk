import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "./error.js";

export type AccountContactsResponseCreateAnAccount1 = {
  errors?: Error[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountContactsResponseCreateAnAccount1Schema: Schema<AccountContactsResponseCreateAnAccount1> =
  s.object<AccountContactsResponseCreateAnAccount1>(
    {
      errors: s.optional(s.array(s.lazy(() => errorSchema))),
    },
    { additionalProperties: s.json() },
  );
