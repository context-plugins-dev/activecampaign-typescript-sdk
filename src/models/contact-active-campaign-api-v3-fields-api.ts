import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksContactActiveCampaignApiV3FieldsApiSchema,
  type LinksContactActiveCampaignApiV3FieldsApi,
} from "./links-contact-active-campaign-api-v3-fields-api.js";

export type ContactActiveCampaignApiV3FieldsApi = {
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
  anonymized?: string;
  adate?: unknown;
  udate?: string;
  edate?: unknown;
  deletedAt?: unknown;
  createdUtcTimestamp?: string;
  updatedUtcTimestamp?: string;
  links?: LinksContactActiveCampaignApiV3FieldsApi;
  id?: string;
  organization?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactActiveCampaignApiV3FieldsApiSchema: Schema<ContactActiveCampaignApiV3FieldsApi> =
  s.object<ContactActiveCampaignApiV3FieldsApi>(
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
      anonymized: s.optional(s.string()),
      adate: s.optional(s.unknown()),
      udate: s.optional(s.string()),
      edate: s.optional(s.unknown()),
      deletedAt: s.optional(s.unknown()),
      createdUtcTimestamp: s.optional(s.string()),
      updatedUtcTimestamp: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksContactActiveCampaignApiV3FieldsApiSchema)),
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
        deletedAt: "deleted_at",
        createdUtcTimestamp: "created_utc_timestamp",
        updatedUtcTimestamp: "updated_utc_timestamp",
      },
    },
    { additionalProperties: s.json() },
  );
