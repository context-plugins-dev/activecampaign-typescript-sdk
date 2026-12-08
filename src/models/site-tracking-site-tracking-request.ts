import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SiteTrackingSiteTrackingRequest = {
  /** Whether site tracking should be enabled */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const siteTrackingSiteTrackingRequestSchema: Schema<SiteTrackingSiteTrackingRequest> =
  s.object<SiteTrackingSiteTrackingRequest>(
    {
      enabled: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
