import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Webhook = {
  /** A name (or label) to give this webhook. */
  name: string;
  /**
   * The URL where the webhook will send the POST request when the event occurs. Note that for https
   * endpoints, we only can send webhooks on port 443, the default https port.
   */
  url: string;
  /** The [event(s)](#section-events) that will trigger the webhook to fire. */
  events: string[];
  /** The [source(s)](#section-sources) causing an event to occur. */
  sources: string[];
  /**
   * The id of a list associated with an event. If set, only events happening on this list id will
   * trigger the webhook. This parameter has no effect on the following webhook events:
   * "subscriber_note", "contact_tag_added", "contact_tag_removed", "contact_task_add", "list_add",
   * "sms_sent", "sms_reply", "sms_unsub", "deal_add", "deal_update", "deal_note_add",
   * "deal_pipeline_add", "deal_stage_add", "deal_task_add", "deal_tasktype_add",
   * "deal_task_complete", "account_add", "account_update", "account_contact_add",
   * "account_contact_update",
   */
  listid?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookSchema: Schema<Webhook> = s.object<Webhook>(
  {
    name: s.string(),
    url: s.string(),
    events: s.array(s.string()),
    sources: s.array(s.string()),
    listid: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
