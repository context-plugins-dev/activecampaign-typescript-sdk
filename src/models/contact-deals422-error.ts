import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "./error.js";

export type ContactDeals422Error = {
  errors?: Error[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDeals422ErrorSchema: Schema<ContactDeals422Error> = s.object<ContactDeals422Error>(
  {
    errors: s.optional(s.array(s.lazy(() => errorSchema))),
  },
  { additionalProperties: s.json() },
);
