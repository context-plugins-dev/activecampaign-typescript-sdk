import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceActiveCampaignSmsBroadcastAiApiSchema,
  type SourceActiveCampaignSmsBroadcastAiApi,
} from "./source-active-campaign-sms-broadcast-ai-api.js";

export type AiBroadcastUpdateRequest = {
  source: SourceActiveCampaignSmsBroadcastAiApi;
  prompt: string;
  tone: string;
  broadcastId: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aiBroadcastUpdateRequestSchema: Schema<AiBroadcastUpdateRequest> =
  s.object<AiBroadcastUpdateRequest>(
    {
      source: sourceActiveCampaignSmsBroadcastAiApiSchema,
      prompt: s.string(),
      tone: s.string(),
      broadcastId: s.int(),
    },
    { additionalProperties: s.json() },
  );
