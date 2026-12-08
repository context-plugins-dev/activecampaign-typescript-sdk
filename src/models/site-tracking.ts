import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SiteTracking = {
  /** @default true */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const siteTrackingSchema: Schema<SiteTracking> = s.object<SiteTracking>(
  {
    enabled: s.defaulted(s.boolean(), true),
  },
  { additionalProperties: s.json() },
);
