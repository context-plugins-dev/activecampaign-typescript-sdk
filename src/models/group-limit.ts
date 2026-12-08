import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksGroupLimitSchema, type LinksGroupLimit } from "./links-group-limit.js";

export type GroupLimit = {
  groupid?: string;
  limitMail?: string;
  limitMailType?: string;
  limitContact?: string;
  limitList?: string;
  limitCampaign?: string;
  limitCampaignType?: string;
  limitAttachment?: string;
  limitUser?: string;
  abuseRatio?: string;
  forceSenderInfo?: string;
  links?: LinksGroupLimit;
  id?: string;
  group?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupLimitSchema: Schema<GroupLimit> = s.object<GroupLimit>(
  {
    groupid: s.optional(s.string()),
    limitMail: s.optional(s.string()),
    limitMailType: s.optional(s.string()),
    limitContact: s.optional(s.string()),
    limitList: s.optional(s.string()),
    limitCampaign: s.optional(s.string()),
    limitCampaignType: s.optional(s.string()),
    limitAttachment: s.optional(s.string()),
    limitUser: s.optional(s.string()),
    abuseRatio: s.optional(s.string()),
    forceSenderInfo: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksGroupLimitSchema)),
    id: s.optional(s.string()),
    group: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
