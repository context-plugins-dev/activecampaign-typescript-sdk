import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `new` - New
 * * `retry` - Retry
 * * `accepted` - Accepted
 * * `sending` - Sending
 * * `sent` - Sent
 * * `receiving` - Receiving
 * * `received` - Received
 * * `delivered` - Delivered
 * * `undelivered` - Undelivered
 * * `failed` - Failed
 * * `read` - Read
 * * `deleted` - Deleted
 */
export const MessageStatusEnum = {
  New: "new",
  Retry: "retry",
  Accepted: "accepted",
  Sending: "sending",
  Sent: "sent",
  Receiving: "receiving",
  Received: "received",
  Delivered: "delivered",
  Undelivered: "undelivered",
  Failed: "failed",
  Read: "read",
  Deleted: "deleted",
} as const;
export type MessageStatusEnum = (typeof MessageStatusEnum)[keyof typeof MessageStatusEnum] | (string & {});

export const messageStatusEnumSchema: EnumSchema<MessageStatusEnum> =
  s.enumOf<MessageStatusEnum>(MessageStatusEnum);
