import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Fields403ErrorModel = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fields403ErrorModelSchema: Schema<Fields403ErrorModel> = s.object<Fields403ErrorModel>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
