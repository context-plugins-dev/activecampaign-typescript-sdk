import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceActiveCampaignSmsBroadcastAiApiSchema,
  type SourceActiveCampaignSmsBroadcastAiApi,
} from "./source-active-campaign-sms-broadcast-ai-api.js";

export type AiBroadcastRequest = {
  source: SourceActiveCampaignSmsBroadcastAiApi;
  /** User prompt for AI generation */
  prompt: string;
  /** Desired tone for the message */
  tone: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aiBroadcastRequestSchema: Schema<AiBroadcastRequest> = s.object<AiBroadcastRequest>(
  {
    source: sourceActiveCampaignSmsBroadcastAiApiSchema,
    prompt: s.string(),
    tone: s.string(),
  },
  { additionalProperties: s.json() },
);
