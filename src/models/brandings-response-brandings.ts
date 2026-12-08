import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { brandingSchema, type Branding } from "./branding.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";

export type BrandingsResponseBrandings = {
  brandings?: Branding[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const brandingsResponseBrandingsSchema: Schema<BrandingsResponseBrandings> =
  s.object<BrandingsResponseBrandings>(
    {
      brandings: s.optional(s.array(s.lazy(() => brandingSchema))),
      meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
