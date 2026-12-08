import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { geoIpSchema, type GeoIp } from "./geo-ip.js";

export type ContactsGeoIpsResponse = {
  geoIps?: GeoIp[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsGeoIpsResponseSchema: Schema<ContactsGeoIpsResponse> = s.object<ContactsGeoIpsResponse>(
  {
    geoIps: s.optional(s.array(s.lazy(() => geoIpSchema))),
  },
  { additionalProperties: s.json() },
);
