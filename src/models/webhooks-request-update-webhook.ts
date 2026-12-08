import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookWebhooksRequestSchema, type WebhookWebhooksRequest } from "./webhook-webhooks-request.js";

export type WebhooksRequestUpdateWebhook = {
  webhook?: WebhookWebhooksRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhooksRequestUpdateWebhookSchema: Schema<WebhooksRequestUpdateWebhook> =
  s.object<WebhooksRequestUpdateWebhook>(
    {
      webhook: s.optional(s.lazy(() => webhookWebhooksRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
