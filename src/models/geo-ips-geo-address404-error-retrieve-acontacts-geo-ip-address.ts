import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GeoIpsGeoAddress404ErrorRetrieveAContactsGeoIpAddress = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const geoIpsGeoAddress404ErrorRetrieveAContactsGeoIpAddressSchema: Schema<GeoIpsGeoAddress404ErrorRetrieveAContactsGeoIpAddress> =
  s.object<GeoIpsGeoAddress404ErrorRetrieveAContactsGeoIpAddress>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
