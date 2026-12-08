import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksLinksCampaignsLinksResponseSchema,
  type LinksLinksCampaignsLinksResponse,
} from "./links-links-campaigns-links-response.js";

export type LinksCampaignsLinksResponse = {
  campaignid?: string;
  messageid?: string;
  link?: string;
  name?: string;
  ref?: string;
  tracked?: string;
  links?: LinksLinksCampaignsLinksResponse;
  id?: string;
  campaign?: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksCampaignsLinksResponseSchema: Schema<LinksCampaignsLinksResponse> =
  s.object<LinksCampaignsLinksResponse>(
    {
      campaignid: s.optional(s.string()),
      messageid: s.optional(s.string()),
      link: s.optional(s.string()),
      name: s.optional(s.string()),
      ref: s.optional(s.string()),
      tracked: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksLinksCampaignsLinksResponseSchema)),
      id: s.optional(s.string()),
      campaign: s.optional(s.string()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
