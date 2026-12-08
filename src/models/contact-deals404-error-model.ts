import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactDeals404ErrorModel = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDeals404ErrorModelSchema: Schema<ContactDeals404ErrorModel> =
  s.object<ContactDeals404ErrorModel>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
