import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsGeoIps404ErrorRetrieveContactGeoIps = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsGeoIps404ErrorRetrieveContactGeoIpsSchema: Schema<ContactsGeoIps404ErrorRetrieveContactGeoIps> =
  s.object<ContactsGeoIps404ErrorRetrieveContactGeoIps>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
