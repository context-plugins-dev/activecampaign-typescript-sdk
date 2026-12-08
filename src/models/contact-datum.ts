import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactDatum = {
  contact?: string;
  tstamp?: string;
  geoTstamp?: unknown;
  geoIp4?: string;
  geoCountry2?: string;
  geoCountry?: string;
  geoState?: string;
  geoCity?: string;
  geoZip?: string;
  geoArea?: string;
  geoLat?: string;
  geoLon?: string;
  geoTz?: string;
  geoTzOffset?: string;
  gaCampaignSource?: string;
  gaCampaignName?: string;
  gaCampaignMedium?: string;
  gaCampaignTerm?: string;
  gaCampaignContent?: string;
  gaCampaignCustomsegment?: string;
  gaFirstVisit?: unknown;
  gaTimesVisited?: string;
  fbId?: string;
  fbName?: string;
  twId?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  createdBy?: string;
  updatedBy?: string;
  links?: unknown[];
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDatumSchema: Schema<ContactDatum> = s.object<ContactDatum>(
  {
    contact: s.optional(s.string()),
    tstamp: s.optional(s.string()),
    geoTstamp: s.optional(s.unknown()),
    geoIp4: s.optional(s.string()),
    geoCountry2: s.optional(s.string()),
    geoCountry: s.optional(s.string()),
    geoState: s.optional(s.string()),
    geoCity: s.optional(s.string()),
    geoZip: s.optional(s.string()),
    geoArea: s.optional(s.string()),
    geoLat: s.optional(s.string()),
    geoLon: s.optional(s.string()),
    geoTz: s.optional(s.string()),
    geoTzOffset: s.optional(s.string()),
    gaCampaignSource: s.optional(s.string()),
    gaCampaignName: s.optional(s.string()),
    gaCampaignMedium: s.optional(s.string()),
    gaCampaignTerm: s.optional(s.string()),
    gaCampaignContent: s.optional(s.string()),
    gaCampaignCustomsegment: s.optional(s.string()),
    gaFirstVisit: s.optional(s.unknown()),
    gaTimesVisited: s.optional(s.string()),
    fbId: s.optional(s.string()),
    fbName: s.optional(s.string()),
    twId: s.optional(s.string()),
    createdTimestamp: s.optional(s.string()),
    updatedTimestamp: s.optional(s.string()),
    createdBy: s.optional(s.string()),
    updatedBy: s.optional(s.string()),
    links: s.optional(s.array(s.unknown())),
    id: s.optional(s.string()),
    _keysMap: {
      geoCountry: "geo_country",
      gaCampaignSource: "ga_campaign_source",
      gaCampaignName: "ga_campaign_name",
      gaCampaignMedium: "ga_campaign_medium",
      gaCampaignTerm: "ga_campaign_term",
      gaCampaignContent: "ga_campaign_content",
      gaCampaignCustomsegment: "ga_campaign_customsegment",
      gaFirstVisit: "ga_first_visit",
      gaTimesVisited: "ga_times_visited",
      fbId: "fb_id",
      fbName: "fb_name",
      twId: "tw_id",
      createdTimestamp: "created_timestamp",
      updatedTimestamp: "updated_timestamp",
      createdBy: "created_by",
      updatedBy: "updated_by",
    },
  },
  { additionalProperties: s.json() },
);
