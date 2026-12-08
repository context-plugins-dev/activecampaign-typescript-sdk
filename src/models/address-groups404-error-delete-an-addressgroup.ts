import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddressGroups404ErrorDeleteAnAddressgroup = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressGroups404ErrorDeleteAnAddressgroupSchema: Schema<AddressGroups404ErrorDeleteAnAddressgroup> =
  s.object<AddressGroups404ErrorDeleteAnAddressgroup>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
