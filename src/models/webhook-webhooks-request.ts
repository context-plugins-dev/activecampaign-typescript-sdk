import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebhookWebhooksRequest = {
  /** A name (or label) to give the webhook. */
  name?: string;
  /** The URL where the webhook will send the POST request when the event occurs. */
  url?: string;
  /**
   * The The [event(s)](#section-events) that will trigger the webhook to fire. that will trigger
   * the webhook to fire.
   */
  events?: string[];
  /** The [source(s)](#section-sources) causing an event to occur. */
  sources?: string[];
  /** The id of a list associated with an event (required for some events). */
  listid?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookWebhooksRequestSchema: Schema<WebhookWebhooksRequest> = s.object<WebhookWebhooksRequest>(
  {
    name: s.optional(s.string()),
    url: s.optional(s.string()),
    events: s.optional(s.array(s.string())),
    sources: s.optional(s.array(s.string())),
    listid: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
