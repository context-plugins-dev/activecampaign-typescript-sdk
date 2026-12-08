import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "./error.js";

export type ContactDeals422ErrorModel = {
  errors?: Error[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDeals422ErrorModelSchema: Schema<ContactDeals422ErrorModel> =
  s.object<ContactDeals422ErrorModel>(
    {
      errors: s.optional(s.array(s.lazy(() => errorSchema))),
    },
    { additionalProperties: s.json() },
  );
