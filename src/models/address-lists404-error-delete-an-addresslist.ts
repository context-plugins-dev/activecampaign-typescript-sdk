import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddressLists404ErrorDeleteAnAddresslist = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressLists404ErrorDeleteAnAddresslistSchema: Schema<AddressLists404ErrorDeleteAnAddresslist> =
  s.object<AddressLists404ErrorDeleteAnAddresslist>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
