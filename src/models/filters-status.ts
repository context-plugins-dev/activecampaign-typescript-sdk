import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FiltersStatus = {
  Draft: "draft",
  Scheduled: "scheduled",
  Sent: "sent",
  PendingReview: "pending_review",
  Sending: "sending",
} as const;
export type FiltersStatus = (typeof FiltersStatus)[keyof typeof FiltersStatus] | (string & {});

export const filtersStatusSchema: EnumSchema<FiltersStatus> = s.enumOf<FiltersStatus>(FiltersStatus);
