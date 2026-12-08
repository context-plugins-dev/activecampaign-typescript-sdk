import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksWithDealActivitiesSchema, type LinksWithDealActivities } from "./links-with-deal-activities.js";

export type DealContactsDealsResponse = {
  hash?: string;
  owner?: string;
  contact?: string;
  organization?: string;
  group?: string;
  stage?: string;
  title?: string;
  description?: string;
  percent?: string;
  cdate?: string;
  mdate?: string;
  nextdate?: unknown;
  nexttaskid?: unknown;
  value?: string;
  currency?: string;
  winProbability?: unknown;
  winProbabilityMdate?: unknown;
  status?: string;
  activitycount?: string;
  nextdealid?: string;
  edate?: unknown;
  links?: LinksWithDealActivities;
  id?: string;
  /** @default true */
  isDisabled?: boolean;
  account?: string;
  customerAccount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealContactsDealsResponseSchema: Schema<DealContactsDealsResponse> =
  s.object<DealContactsDealsResponse>(
    {
      hash: s.optional(s.string()),
      owner: s.optional(s.string()),
      contact: s.optional(s.string()),
      organization: s.optional(s.string()),
      group: s.optional(s.string()),
      stage: s.optional(s.string()),
      title: s.optional(s.string()),
      description: s.optional(s.string()),
      percent: s.optional(s.string()),
      cdate: s.optional(s.string()),
      mdate: s.optional(s.string()),
      nextdate: s.optional(s.unknown()),
      nexttaskid: s.optional(s.unknown()),
      value: s.optional(s.string()),
      currency: s.optional(s.string()),
      winProbability: s.optional(s.unknown()),
      winProbabilityMdate: s.optional(s.unknown()),
      status: s.optional(s.string()),
      activitycount: s.optional(s.string()),
      nextdealid: s.optional(s.string()),
      edate: s.optional(s.unknown()),
      links: s.optional(s.lazy(() => linksWithDealActivitiesSchema)),
      id: s.optional(s.string()),
      isDisabled: s.defaulted(s.boolean(), true),
      account: s.optional(s.string()),
      customerAccount: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
