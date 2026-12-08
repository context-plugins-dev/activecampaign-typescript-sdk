import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  siteTrackingSiteTrackingRequestSchema,
  type SiteTrackingSiteTrackingRequest,
} from "./site-tracking-site-tracking-request.js";

export type SiteTrackingRequest = {
  siteTracking?: SiteTrackingSiteTrackingRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const siteTrackingRequestSchema: Schema<SiteTrackingRequest> = s.object<SiteTrackingRequest>(
  {
    siteTracking: s.optional(s.lazy(() => siteTrackingSiteTrackingRequestSchema)),
  },
  { additionalProperties: s.json() },
);
