import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `draft` - Draft
 * * `approved` - Approved
 * * `in_appeal` - In Appeal
 * * `pending` - Pending
 * * `rejected` - Rejected
 * * `pending_deletion` - Pending Deletion
 * * `deleted` - Deleted
 * * `disabled` - Disabled
 * * `submitted` - Submitted
 */
export const WhatsAppTemplateStatusEnum = {
  Draft: "draft",
  Approved: "approved",
  InAppeal: "in_appeal",
  Pending: "pending",
  Rejected: "rejected",
  PendingDeletion: "pending_deletion",
  Deleted: "deleted",
  Disabled: "disabled",
  Submitted: "submitted",
} as const;
export type WhatsAppTemplateStatusEnum =
  | (typeof WhatsAppTemplateStatusEnum)[keyof typeof WhatsAppTemplateStatusEnum]
  | (string & {});

export const whatsAppTemplateStatusEnumSchema: EnumSchema<WhatsAppTemplateStatusEnum> =
  s.enumOf<WhatsAppTemplateStatusEnum>(WhatsAppTemplateStatusEnum);
