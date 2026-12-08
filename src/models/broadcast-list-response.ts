import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  broadcastMessageInternalSchema,
  broadcastMessageSchema,
  type BroadcastMessage,
} from "./broadcast-message.js";
import {
  metaBroadcastListResponseSchema,
  type MetaBroadcastListResponse,
} from "./meta-broadcast-list-response.js";

export type BroadcastListResponse = {
  broadcasts?: BroadcastMessage[];
  meta?: MetaBroadcastListResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const broadcastListResponseProperties: s.Shape<BroadcastListResponse> = {
  broadcasts: s.optional(s.array(s.lazy(() => broadcastMessageInternalSchema))),
  meta: s.optional(s.lazy(() => metaBroadcastListResponseSchema)),
};

export const broadcastListResponseInternalSchema: Schema<BroadcastListResponse> =
  s.object<BroadcastListResponse>(broadcastListResponseProperties, { additionalProperties: s.json() });

export const broadcastListResponseSchema: Schema<BroadcastListResponse> = s.lazySchema(() =>
  s.object<BroadcastListResponse>(
    {
      ...broadcastListResponseProperties,
      broadcasts: s.optional(s.array(s.lazy(() => broadcastMessageSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
