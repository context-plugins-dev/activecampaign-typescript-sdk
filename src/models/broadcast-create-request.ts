import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusBroadcastCreateRequestSchema,
  type StatusBroadcastCreateRequest,
} from "./status-broadcast-create-request.js";

export type BroadcastCreateRequest = {
  /** Name of the broadcast */
  name: string;
  /** ID for sender name */
  addressId?: number | null;
  /** SMS message content */
  body: string;
  /** Media URLs for MMS */
  mediaUrls?: string[];
  previewUrl?: string;
  shortenTrackLinksEnabled?: boolean;
  status?: StatusBroadcastCreateRequest;
  scheduledDate?: Date;
  sentToCount?: number;
  listIds?: number[];
  segmentId?: string;
  /** custom segment id generated from segmentsV2 endpoint and passing in a valid audience */
  customSegmentId?: string | null;
  labelIds?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const broadcastCreateRequestProperties: s.Shape<BroadcastCreateRequest> = {
  name: s.string(),
  addressId: s.optionalNullable(s.int()),
  body: s.string(),
  mediaUrls: s.optional(s.array(s.string())),
  previewUrl: s.optional(s.string()),
  shortenTrackLinksEnabled: s.optional(s.boolean()),
  status: s.optional(s.lazy(() => statusBroadcastCreateRequestSchema)),
  scheduledDate: s.optional(s.dateTime()),
  sentToCount: s.optional(s.int()),
  listIds: s.optional(s.array(s.int())),
  segmentId: s.optional(s.string()),
  customSegmentId: s.optionalNullable(s.string()),
  labelIds: s.optional(s.array(s.int())),
  _keysMap: {
    addressId: "address_id",
    mediaUrls: "media_urls",
    previewUrl: "preview_url",
    shortenTrackLinksEnabled: "shorten_track_links_enabled",
    scheduledDate: "scheduled_date",
    sentToCount: "sent_to_count",
    listIds: "list_ids",
    segmentId: "segment_id",
    customSegmentId: "custom_segment_id",
    labelIds: "label_ids",
  },
};

export const broadcastCreateRequestInternalSchema: Schema<BroadcastCreateRequest> =
  s.object<BroadcastCreateRequest>(broadcastCreateRequestProperties, { additionalProperties: s.json() });

export const broadcastCreateRequestSchema: Schema<BroadcastCreateRequest> = s.lazySchema(() =>
  s.object<BroadcastCreateRequest>(
    {
      ...broadcastCreateRequestProperties,
      mediaUrls: s.optional(s.array(s.string().check(s.url()))),
      previewUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
