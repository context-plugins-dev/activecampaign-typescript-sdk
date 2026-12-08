import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusActivecampaignTemplatesApi = {
  Approved: "approved",
  Deleted: "deleted",
  Disabled: "disabled",
  Draft: "draft",
  InAppeal: "in_appeal",
  Pending: "pending",
  PendingDeletion: "pending_deletion",
  Rejected: "rejected",
  Submitted: "submitted",
} as const;
export type StatusActivecampaignTemplatesApi =
  | (typeof StatusActivecampaignTemplatesApi)[keyof typeof StatusActivecampaignTemplatesApi]
  | (string & {});

export const statusActivecampaignTemplatesApiSchema: EnumSchema<StatusActivecampaignTemplatesApi> =
  s.enumOf<StatusActivecampaignTemplatesApi>(StatusActivecampaignTemplatesApi);
