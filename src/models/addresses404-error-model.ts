import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Addresses404ErrorModel = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addresses404ErrorModelSchema: Schema<Addresses404ErrorModel> = s.object<Addresses404ErrorModel>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
