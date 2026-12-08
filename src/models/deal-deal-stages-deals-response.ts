import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksDealActiveCampaignApiV3DealsApiSchema,
  type LinksDealActiveCampaignApiV3DealsApi,
} from "./links-deal-active-campaign-api-v3-deals-api.js";

export type DealDealStagesDealsResponse = {
  activitycount?: string;
  cdate?: string;
  contact?: string;
  currency?: string;
  edate?: string;
  group?: string;
  hash?: string;
  id?: string;
  links?: LinksDealActiveCampaignApiV3DealsApi;
  mdate?: string;
  nextTask?: unknown;
  nextdealid?: string;
  nexttaskid?: string;
  organization?: unknown;
  owner?: string;
  percent?: string;
  stage?: string;
  status?: string;
  title?: string;
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealDealStagesDealsResponseSchema: Schema<DealDealStagesDealsResponse> =
  s.object<DealDealStagesDealsResponse>(
    {
      activitycount: s.optional(s.string()),
      cdate: s.optional(s.string()),
      contact: s.optional(s.string()),
      currency: s.optional(s.string()),
      edate: s.optional(s.string()),
      group: s.optional(s.string()),
      hash: s.optional(s.string()),
      id: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksDealActiveCampaignApiV3DealsApiSchema)),
      mdate: s.optional(s.string()),
      nextTask: s.optional(s.unknown()),
      nextdealid: s.optional(s.string()),
      nexttaskid: s.optional(s.string()),
      organization: s.optional(s.unknown()),
      owner: s.optional(s.string()),
      percent: s.optional(s.string()),
      stage: s.optional(s.string()),
      status: s.optional(s.string()),
      title: s.optional(s.string()),
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
