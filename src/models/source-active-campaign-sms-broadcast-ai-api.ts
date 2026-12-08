import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SourceActiveCampaignSmsBroadcastAiApi = {
  AiIndex: "ai_index",
  SmsIndex: "sms_index",
  AiBuilder: "ai_builder",
} as const;
export type SourceActiveCampaignSmsBroadcastAiApi =
  | (typeof SourceActiveCampaignSmsBroadcastAiApi)[keyof typeof SourceActiveCampaignSmsBroadcastAiApi]
  | (string & {});

export const sourceActiveCampaignSmsBroadcastAiApiSchema: EnumSchema<SourceActiveCampaignSmsBroadcastAiApi> =
  s.enumOf<SourceActiveCampaignSmsBroadcastAiApi>(SourceActiveCampaignSmsBroadcastAiApi);
