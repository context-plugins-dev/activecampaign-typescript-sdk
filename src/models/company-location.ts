import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CompanyLocation = {
  city?: string;
  country?: string;
  countryCode?: string;
  region?: string;
  state?: string;
  subregion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const companyLocationSchema: Schema<CompanyLocation> = s.object<CompanyLocation>(
  {
    city: s.optional(s.string()),
    country: s.optional(s.string()),
    countryCode: s.optional(s.string()),
    region: s.optional(s.string()),
    state: s.optional(s.string()),
    subregion: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
