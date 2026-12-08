import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksContactSchema, type LinksContact } from "./links-contact.js";

export type ContactContactsContactDealsResponse = {
  cdate?: string;
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  orgid?: string;
  orgname?: string;
  segmentioId?: string;
  bouncedHard?: string;
  bouncedSoft?: string;
  bouncedDate?: string;
  ip?: string;
  ua?: string;
  hash?: string;
  socialdataLastcheck?: string;
  emailLocal?: string;
  emailDomain?: string;
  sentcnt?: string;
  ratingTstamp?: string;
  gravatar?: string;
  deleted?: string;
  anonymized?: string;
  adate?: string;
  udate?: string;
  edate?: string;
  deletedAt?: string;
  createdUtcTimestamp?: string;
  updatedUtcTimestamp?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  createdBy?: string;
  updatedBy?: string;
  /** @default true */
  emailEmpty?: boolean;
  mppTracking?: string;
  links?: LinksContact;
  id?: string;
  organization?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactContactsContactDealsResponseSchema: Schema<ContactContactsContactDealsResponse> =
  s.object<ContactContactsContactDealsResponse>(
    {
      cdate: s.optional(s.string()),
      email: s.optional(s.string()),
      phone: s.optional(s.string()),
      firstName: s.optional(s.string()),
      lastName: s.optional(s.string()),
      orgid: s.optional(s.string()),
      orgname: s.optional(s.string()),
      segmentioId: s.optional(s.string()),
      bouncedHard: s.optional(s.string()),
      bouncedSoft: s.optional(s.string()),
      bouncedDate: s.optional(s.string()),
      ip: s.optional(s.string()),
      ua: s.optional(s.string()),
      hash: s.optional(s.string()),
      socialdataLastcheck: s.optional(s.string()),
      emailLocal: s.optional(s.string()),
      emailDomain: s.optional(s.string()),
      sentcnt: s.optional(s.string()),
      ratingTstamp: s.optional(s.string()),
      gravatar: s.optional(s.string()),
      deleted: s.optional(s.string()),
      anonymized: s.optional(s.string()),
      adate: s.optional(s.string()),
      udate: s.optional(s.string()),
      edate: s.optional(s.string()),
      deletedAt: s.optional(s.string()),
      createdUtcTimestamp: s.optional(s.string()),
      updatedUtcTimestamp: s.optional(s.string()),
      createdTimestamp: s.optional(s.string()),
      updatedTimestamp: s.optional(s.string()),
      createdBy: s.optional(s.string()),
      updatedBy: s.optional(s.string()),
      emailEmpty: s.defaulted(s.boolean(), true),
      mppTracking: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksContactSchema)),
      id: s.optional(s.string()),
      organization: s.optional(s.string()),
      _keysMap: {
        segmentioId: "segmentio_id",
        bouncedHard: "bounced_hard",
        bouncedSoft: "bounced_soft",
        bouncedDate: "bounced_date",
        socialdataLastcheck: "socialdata_lastcheck",
        emailLocal: "email_local",
        emailDomain: "email_domain",
        ratingTstamp: "rating_tstamp",
        deletedAt: "deleted_at",
        createdUtcTimestamp: "created_utc_timestamp",
        updatedUtcTimestamp: "updated_utc_timestamp",
        createdTimestamp: "created_timestamp",
        updatedTimestamp: "updated_timestamp",
        createdBy: "created_by",
        updatedBy: "updated_by",
        emailEmpty: "email_empty",
        mppTracking: "mpp_tracking",
      },
    },
    { additionalProperties: s.json() },
  );
