import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksDealActiveCampaignApiV3DealsApiSchema,
  type LinksDealActiveCampaignApiV3DealsApi,
} from "./links-deal-active-campaign-api-v3-deals-api.js";

export type DealDealsNotesResponseUpdateADealNote = {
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
  nextTask?: string;
  nextdate?: string;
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

export const dealDealsNotesResponseUpdateADealNoteSchema: Schema<DealDealsNotesResponseUpdateADealNote> =
  s.object<DealDealsNotesResponseUpdateADealNote>(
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
      nextTask: s.optional(s.string()),
      nextdate: s.optional(s.string()),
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
