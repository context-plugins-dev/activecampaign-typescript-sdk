import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddressLists404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressLists404ErrorSchema: Schema<AddressLists404Error> = s.object<AddressLists404Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
