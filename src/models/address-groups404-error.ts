import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddressGroups404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressGroups404ErrorSchema: Schema<AddressGroups404Error> = s.object<AddressGroups404Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
