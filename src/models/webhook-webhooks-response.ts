import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebhookWebhooksResponse = {
  cdate?: string;
  listid?: string;
  name?: string;
  url?: string;
  events?: string[];
  sources?: string[];
  links?: unknown[];
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookWebhooksResponseSchema: Schema<WebhookWebhooksResponse> =
  s.object<WebhookWebhooksResponse>(
    {
      cdate: s.optional(s.string()),
      listid: s.optional(s.string()),
      name: s.optional(s.string()),
      url: s.optional(s.string()),
      events: s.optional(s.array(s.string())),
      sources: s.optional(s.array(s.string())),
      links: s.optional(s.array(s.unknown())),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
