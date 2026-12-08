import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksWithBounceLogsSchema, type LinksWithBounceLogs } from "./links-with-bounce-logs.js";

export type ContactContactsResponseGetContact = {
  cdate?: string;
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  orgid?: string;
  segmentioId?: string;
  bouncedHard?: string;
  bouncedSoft?: string;
  bouncedDate?: unknown;
  ip?: string;
  ua?: unknown;
  hash?: string;
  socialdataLastcheck?: unknown;
  emailLocal?: string;
  emailDomain?: string;
  sentcnt?: string;
  ratingTstamp?: unknown;
  gravatar?: string;
  deleted?: string;
  adate?: unknown;
  udate?: unknown;
  edate?: unknown;
  contactAutomations?: string[];
  contactLists?: string[];
  fieldValues?: string[];
  geoIps?: string[];
  deals?: string[];
  accountContacts?: string[];
  links?: LinksWithBounceLogs;
  id?: string;
  organization?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactContactsResponseGetContactSchema: Schema<ContactContactsResponseGetContact> =
  s.object<ContactContactsResponseGetContact>(
    {
      cdate: s.optional(s.string()),
      email: s.optional(s.string()),
      phone: s.optional(s.string()),
      firstName: s.optional(s.string()),
      lastName: s.optional(s.string()),
      orgid: s.optional(s.string()),
      segmentioId: s.optional(s.string()),
      bouncedHard: s.optional(s.string()),
      bouncedSoft: s.optional(s.string()),
      bouncedDate: s.optional(s.unknown()),
      ip: s.optional(s.string()),
      ua: s.optional(s.unknown()),
      hash: s.optional(s.string()),
      socialdataLastcheck: s.optional(s.unknown()),
      emailLocal: s.optional(s.string()),
      emailDomain: s.optional(s.string()),
      sentcnt: s.optional(s.string()),
      ratingTstamp: s.optional(s.unknown()),
      gravatar: s.optional(s.string()),
      deleted: s.optional(s.string()),
      adate: s.optional(s.unknown()),
      udate: s.optional(s.unknown()),
      edate: s.optional(s.unknown()),
      contactAutomations: s.optional(s.array(s.string())),
      contactLists: s.optional(s.array(s.string())),
      fieldValues: s.optional(s.array(s.string())),
      geoIps: s.optional(s.array(s.string())),
      deals: s.optional(s.array(s.string())),
      accountContacts: s.optional(s.array(s.string())),
      links: s.optional(s.lazy(() => linksWithBounceLogsSchema)),
      id: s.optional(s.string()),
      organization: s.optional(s.unknown()),
      _keysMap: {
        segmentioId: "segmentio_id",
        bouncedHard: "bounced_hard",
        bouncedSoft: "bounced_soft",
        bouncedDate: "bounced_date",
        socialdataLastcheck: "socialdata_lastcheck",
        emailLocal: "email_local",
        emailDomain: "email_domain",
        ratingTstamp: "rating_tstamp",
      },
    },
    { additionalProperties: s.json() },
  );
