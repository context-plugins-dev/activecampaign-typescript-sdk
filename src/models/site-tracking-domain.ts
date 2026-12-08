import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SiteTrackingDomain = {
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const siteTrackingDomainSchema: Schema<SiteTrackingDomain> = s.object<SiteTrackingDomain>(
  {
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
