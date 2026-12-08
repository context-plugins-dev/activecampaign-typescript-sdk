import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusActiveCampaignSmsBroadcastBroadcastsApiSchema,
  type StatusActiveCampaignSmsBroadcastBroadcastsApi,
} from "./status-active-campaign-sms-broadcast-broadcasts-api.js";

export type BroadcastUpdateRequest = {
  name?: string;
  addressId?: number | null;
  body?: string;
  mediaUrls?: string[];
  previewUrl?: string;
  shortenTrackLinksEnabled?: boolean;
  /** Status of the broadcast. pending_review starts kicks off the broadcast to be sent */
  status?: StatusActiveCampaignSmsBroadcastBroadcastsApi;
  scheduledDate?: Date;
  sentToCount?: number;
  listIds?: number[];
  segmentId?: string;
  /** custom run id generated from segmentMatchSome endpoint and passing a valid segment id */
  customRunId?: string | null;
  /** custom segment id generated from segmentsV2 endpoint and passing in a valid audience */
  customSegmentId?: string | null;
  labelIds?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const broadcastUpdateRequestProperties: s.Shape<BroadcastUpdateRequest> = {
  name: s.optional(s.string()),
  addressId: s.optionalNullable(s.int()),
  body: s.optional(s.string()),
  mediaUrls: s.optional(s.array(s.string())),
  previewUrl: s.optional(s.string()),
  shortenTrackLinksEnabled: s.optional(s.boolean()),
  status: s.optional(s.lazy(() => statusActiveCampaignSmsBroadcastBroadcastsApiSchema)),
  scheduledDate: s.optional(s.dateTime()),
  sentToCount: s.optional(s.int()),
  listIds: s.optional(s.array(s.int())),
  segmentId: s.optional(s.string()),
  customRunId: s.optionalNullable(s.string()),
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
    customRunId: "custom_run_id",
    customSegmentId: "custom_segment_id",
    labelIds: "label_ids",
  },
};

export const broadcastUpdateRequestInternalSchema: Schema<BroadcastUpdateRequest> =
  s.object<BroadcastUpdateRequest>(broadcastUpdateRequestProperties, { additionalProperties: s.json() });

export const broadcastUpdateRequestSchema: Schema<BroadcastUpdateRequest> = s.lazySchema(() =>
  s.object<BroadcastUpdateRequest>(
    {
      ...broadcastUpdateRequestProperties,
      mediaUrls: s.optional(s.array(s.string().check(s.url()))),
      previewUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
