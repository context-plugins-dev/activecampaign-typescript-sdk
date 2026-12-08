import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { siteTrackingSchema, type SiteTracking } from "./site-tracking.js";

export type SiteTrackingResponse = {
  siteTracking?: SiteTracking;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const siteTrackingResponseSchema: Schema<SiteTrackingResponse> = s.object<SiteTrackingResponse>(
  {
    siteTracking: s.optional(s.lazy(() => siteTrackingSchema)),
  },
  { additionalProperties: s.json() },
);
