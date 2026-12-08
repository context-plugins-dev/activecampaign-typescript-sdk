import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CampaignsEditRequest = {
  /** Campaign name */
  name?: string;
  /** Campaign type */
  type?: string;
  /**
   * Id of selected segment. Both integer segment id's and string based segment id's are supported.
   */
  segmentId?: string;
  /** Id of selected address */
  addressId?: number;
  /** Array of selected lists ids */
  listIds?: number[];
  /** Turn on/off reply tracking */
  replyTrackingEnabled?: boolean;
  /** Turn on/off link tracking */
  linkTrackingEnabled?: boolean;
  /** Turn on/off google analytics link tracking */
  googleAnalyticsLinkTrackingEnabled?: boolean;
  /** Name of campaign in google analytics */
  googleAnalyticsCampaignName?: string;
  /** Turn on/off read tracking */
  readTrackingEnabled?: boolean;
  /** Should send only to existing customers */
  sendToExistingSubscribers?: boolean;
  /** Campaign can contains split content */
  canSplitContent?: boolean;
  /** Is campaign recurring */
  recurring?: boolean;
  /** Determine value of responder offset in days */
  responderDaysOffset?: number;
  /** Determine value of responder offset in hours */
  responderHoursOffset?: number;
  /** Date of sending */
  scheduledDate?: string;
  /** Field basic on witch reminder will be triggered */
  reminderField?: string;
  /** Value of reminder offset */
  reminderOffset?: number;
  /** Type of reminder offset */
  reminderOffsetType?: string;
  /** Format of reminder date */
  reminderType?: string;
  /** Interval for RSS */
  rssInterval?: number;
  /** Type of split campaign */
  splitType?: string;
  /** Period wait time */
  splitWinnerWaitPeriod?: number;
  /** Determine period type */
  splitWinnerWaitPeriodType?: string;
  /** Is campaign public */
  publicCampaignArchive?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignsEditRequestSchema: Schema<CampaignsEditRequest> = s.object<CampaignsEditRequest>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    segmentId: s.optional(s.string()),
    addressId: s.optional(s.int()),
    listIds: s.optional(s.array(s.int())),
    replyTrackingEnabled: s.optional(s.boolean()),
    linkTrackingEnabled: s.optional(s.boolean()),
    googleAnalyticsLinkTrackingEnabled: s.optional(s.boolean()),
    googleAnalyticsCampaignName: s.optional(s.string()),
    readTrackingEnabled: s.optional(s.boolean()),
    sendToExistingSubscribers: s.optional(s.boolean()),
    canSplitContent: s.optional(s.boolean()),
    recurring: s.optional(s.boolean()),
    responderDaysOffset: s.optional(s.int()),
    responderHoursOffset: s.optional(s.int()),
    scheduledDate: s.optional(s.string()),
    reminderField: s.optional(s.string()),
    reminderOffset: s.optional(s.int()),
    reminderOffsetType: s.optional(s.string()),
    reminderType: s.optional(s.string()),
    rssInterval: s.optional(s.int()),
    splitType: s.optional(s.string()),
    splitWinnerWaitPeriod: s.optional(s.int()),
    splitWinnerWaitPeriodType: s.optional(s.string()),
    publicCampaignArchive: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
