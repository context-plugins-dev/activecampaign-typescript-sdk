import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current status of the broadcast */
export const StatusBroadcastMessage = {
  Draft: "draft",
  Scheduled: "scheduled",
  Sent: "sent",
  PendingReview: "pending_review",
  Sending: "sending",
} as const;
export type StatusBroadcastMessage =
  | (typeof StatusBroadcastMessage)[keyof typeof StatusBroadcastMessage]
  | (string & {});

export const statusBroadcastMessageSchema: EnumSchema<StatusBroadcastMessage> =
  s.enumOf<StatusBroadcastMessage>(StatusBroadcastMessage);
