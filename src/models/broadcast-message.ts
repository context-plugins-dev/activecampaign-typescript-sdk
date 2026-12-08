import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusBroadcastMessageSchema, type StatusBroadcastMessage } from "./status-broadcast-message.js";

export type BroadcastMessage = {
  /** Unique identifier for the broadcast */
  id?: number;
  /** Name of the broadcast */
  name?: string;
  /** ID used to get sender name */
  addressId?: number | null;
  /** SMS message content */
  body?: string;
  /** Media URLs for MMS messages */
  mediaUrls?: string[];
  /** URL for message preview */
  previewUrl?: string;
  /** Whether link shortening is enabled */
  shortenTrackLinksEnabled?: boolean;
  /** Current status of the broadcast */
  status?: StatusBroadcastMessage;
  /** Date when broadcast was sent */
  sentDate?: Date | null;
  /** Scheduled send date (UTC) */
  scheduledDate?: Date | null;
  /** custom run id generated from segmentMatchSome endpoint */
  customRunId?: string | null;
  /** custom segment id generated from segmentsV2 endpoint and passing in a valid audience */
  customSegmentId?: string | null;
  /** User ID who scheduled the broadcast */
  scheduledBy?: number | null;
  /** Number of recipients */
  sentToCount?: number | null;
  /** Creation timestamp */
  createdAt?: Date;
  /** User ID who created the broadcast */
  createdBy?: number;
  /** Last update timestamp */
  updatedAt?: Date;
  /** User ID who last updated */
  updatedBy?: number;
  /** Deletion timestamp (for soft deletes) */
  deletedAt?: Date | null;
  /** Sift approval status */
  siftApproved?: number;
  /** ARC approval status */
  arcApproved?: number;
  /** Whether quiet hours are enabled */
  quietHoursEnabled?: number | null;
  /** Associated list IDs */
  listIds?: number[];
  /** Segment ID (can be UUID or integer string) */
  segmentId?: string | null;
  /** Associated label IDs */
  labelIds?: number[] | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const broadcastMessageProperties: s.Shape<BroadcastMessage> = {
  id: s.optional(s.int()),
  name: s.optional(s.string()),
  addressId: s.optionalNullable(s.int()),
  body: s.optional(s.string()),
  mediaUrls: s.optional(s.array(s.string())),
  previewUrl: s.optional(s.string()),
  shortenTrackLinksEnabled: s.optional(s.boolean()),
  status: s.optional(s.lazy(() => statusBroadcastMessageSchema)),
  sentDate: s.optionalNullable(s.dateTime()),
  scheduledDate: s.optionalNullable(s.dateTime()),
  customRunId: s.optionalNullable(s.string()),
  customSegmentId: s.optionalNullable(s.string()),
  scheduledBy: s.optionalNullable(s.int()),
  sentToCount: s.optionalNullable(s.int()),
  createdAt: s.optional(s.dateTime()),
  createdBy: s.optional(s.int()),
  updatedAt: s.optional(s.dateTime()),
  updatedBy: s.optional(s.int()),
  deletedAt: s.optionalNullable(s.dateTime()),
  siftApproved: s.optional(s.int()),
  arcApproved: s.optional(s.int()),
  quietHoursEnabled: s.optionalNullable(s.int()),
  listIds: s.optional(s.array(s.int())),
  segmentId: s.optionalNullable(s.string()),
  labelIds: s.optionalNullable(s.array(s.int())),
  _keysMap: {
    addressId: "address_id",
    mediaUrls: "media_urls",
    previewUrl: "preview_url",
    shortenTrackLinksEnabled: "shorten_track_links_enabled",
    sentDate: "sent_date",
    scheduledDate: "scheduled_date",
    customRunId: "custom_run_id",
    customSegmentId: "custom_segment_id",
    scheduledBy: "scheduled_by",
    sentToCount: "sent_to_count",
    createdAt: "created_at",
    createdBy: "created_by",
    updatedAt: "updated_at",
    updatedBy: "updated_by",
    deletedAt: "deleted_at",
    siftApproved: "sift_approved",
    arcApproved: "arc_approved",
    quietHoursEnabled: "quiet_hours_enabled",
    listIds: "list_ids",
    segmentId: "segment_id",
    labelIds: "label_ids",
  },
};

export const broadcastMessageInternalSchema: Schema<BroadcastMessage> = s.object<BroadcastMessage>(
  broadcastMessageProperties,
  { additionalProperties: s.json() },
);

export const broadcastMessageSchema: Schema<BroadcastMessage> = s.lazySchema(() =>
  s.object<BroadcastMessage>(
    {
      ...broadcastMessageProperties,
      mediaUrls: s.optional(s.array(s.string().check(s.url()))),
      previewUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
