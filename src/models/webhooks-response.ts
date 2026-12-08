import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookWebhooksResponseSchema, type WebhookWebhooksResponse } from "./webhook-webhooks-response.js";

export type WebhooksResponse = {
  webhook?: WebhookWebhooksResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhooksResponseSchema: Schema<WebhooksResponse> = s.object<WebhooksResponse>(
  {
    webhook: s.optional(s.lazy(() => webhookWebhooksResponseSchema)),
  },
  { additionalProperties: s.json() },
);
