import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GeoAddress = {
  ip4?: string;
  country2?: string;
  country?: string;
  state?: string;
  city?: string;
  zip?: string;
  area?: string;
  lat?: string;
  lon?: string;
  tz?: string;
  tstamp?: string;
  links?: unknown[];
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const geoAddressSchema: Schema<GeoAddress> = s.object<GeoAddress>(
  {
    ip4: s.optional(s.string()),
    country2: s.optional(s.string()),
    country: s.optional(s.string()),
    state: s.optional(s.string()),
    city: s.optional(s.string()),
    zip: s.optional(s.string()),
    area: s.optional(s.string()),
    lat: s.optional(s.string()),
    lon: s.optional(s.string()),
    tz: s.optional(s.string()),
    tstamp: s.optional(s.string()),
    links: s.optional(s.array(s.unknown())),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
