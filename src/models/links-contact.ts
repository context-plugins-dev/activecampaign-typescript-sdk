import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksContact = {
  bounceLogs?: string;
  contactAutomations?: string;
  contactData?: string;
  contactGoals?: string;
  contactLists?: string;
  contactLogs?: string;
  contactTags?: string;
  contactDeals?: string;
  deals?: string;
  fieldValues?: string;
  geoIps?: string;
  notes?: string;
  organization?: string;
  plusAppend?: string;
  trackingLogs?: string;
  scoreValues?: string;
  accountContacts?: string;
  automationEntryCounts?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksContactSchema: Schema<LinksContact> = s.object<LinksContact>(
  {
    bounceLogs: s.optional(s.string()),
    contactAutomations: s.optional(s.string()),
    contactData: s.optional(s.string()),
    contactGoals: s.optional(s.string()),
    contactLists: s.optional(s.string()),
    contactLogs: s.optional(s.string()),
    contactTags: s.optional(s.string()),
    contactDeals: s.optional(s.string()),
    deals: s.optional(s.string()),
    fieldValues: s.optional(s.string()),
    geoIps: s.optional(s.string()),
    notes: s.optional(s.string()),
    organization: s.optional(s.string()),
    plusAppend: s.optional(s.string()),
    trackingLogs: s.optional(s.string()),
    scoreValues: s.optional(s.string()),
    accountContacts: s.optional(s.string()),
    automationEntryCounts: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
