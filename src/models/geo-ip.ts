import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksGeoIpSchema, type LinksGeoIp } from "./links-geo-ip.js";

export type GeoIp = {
  contact?: string;
  campaignid?: string;
  messageid?: string;
  geoaddrid?: string;
  ip4?: string;
  tstamp?: string;
  geoAddress?: string;
  links?: LinksGeoIp;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const geoIpSchema: Schema<GeoIp> = s.object<GeoIp>(
  {
    contact: s.optional(s.string()),
    campaignid: s.optional(s.string()),
    messageid: s.optional(s.string()),
    geoaddrid: s.optional(s.string()),
    ip4: s.optional(s.string()),
    tstamp: s.optional(s.string()),
    geoAddress: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksGeoIpSchema)),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
