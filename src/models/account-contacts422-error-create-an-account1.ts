import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "./error.js";

export type AccountContacts422ErrorCreateAnAccount1 = {
  errors?: Error[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountContacts422ErrorCreateAnAccount1Schema: Schema<AccountContacts422ErrorCreateAnAccount1> =
  s.object<AccountContacts422ErrorCreateAnAccount1>(
    {
      errors: s.optional(s.array(s.lazy(() => errorSchema))),
    },
    { additionalProperties: s.json() },
  );
