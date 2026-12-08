import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metaPrismUrlWhitelistingsResponseSchema,
  type MetaPrismUrlWhitelistingsResponse,
} from "./meta-prism-url-whitelistings-response.js";
import { siteTrackingDomainSchema, type SiteTrackingDomain } from "./site-tracking-domain.js";

export type PrismUrlWhitelistingsResponse = {
  siteTrackingDomains?: SiteTrackingDomain[];
  meta?: MetaPrismUrlWhitelistingsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prismUrlWhitelistingsResponseSchema: Schema<PrismUrlWhitelistingsResponse> =
  s.object<PrismUrlWhitelistingsResponse>(
    {
      siteTrackingDomains: s.optional(s.array(s.lazy(() => siteTrackingDomainSchema))),
      meta: s.optional(s.lazy(() => metaPrismUrlWhitelistingsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
