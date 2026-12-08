import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksGeoIp = {
  geoAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksGeoIpSchema: Schema<LinksGeoIp> = s.object<LinksGeoIp>(
  {
    geoAddress: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
