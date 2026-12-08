import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Messages404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messages404ErrorSchema: Schema<Messages404Error> = s.object<Messages404Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
