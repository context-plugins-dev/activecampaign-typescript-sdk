import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { geoAddressSchema, type GeoAddress } from "./geo-address.js";

export type GeoIpsGeoAddressResponse = {
  geoAddress?: GeoAddress;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const geoIpsGeoAddressResponseSchema: Schema<GeoIpsGeoAddressResponse> =
  s.object<GeoIpsGeoAddressResponse>(
    {
      geoAddress: s.optional(s.lazy(() => geoAddressSchema)),
    },
    { additionalProperties: s.json() },
  );
