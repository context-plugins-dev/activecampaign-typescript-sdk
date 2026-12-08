import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "./error.js";

export type Accounts422ErrorCreateAnAccountNew = {
  errors?: Error[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accounts422ErrorCreateAnAccountNewSchema: Schema<Accounts422ErrorCreateAnAccountNew> =
  s.object<Accounts422ErrorCreateAnAccountNew>(
    {
      errors: s.optional(s.array(s.lazy(() => errorSchema))),
    },
    { additionalProperties: s.json() },
  );
