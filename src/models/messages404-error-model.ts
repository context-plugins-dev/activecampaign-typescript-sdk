import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Messages404ErrorModel = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messages404ErrorModelSchema: Schema<Messages404ErrorModel> = s.object<Messages404ErrorModel>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
