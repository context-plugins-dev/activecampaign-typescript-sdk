import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksCampaignsLinksResponseSchema,
  type LinksCampaignsLinksResponse,
} from "./links-campaigns-links-response.js";

export type CampaignsLinksResponse = {
  links?: LinksCampaignsLinksResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignsLinksResponseSchema: Schema<CampaignsLinksResponse> = s.object<CampaignsLinksResponse>(
  {
    links: s.optional(s.array(s.lazy(() => linksCampaignsLinksResponseSchema))),
  },
  { additionalProperties: s.json() },
);
