import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CampaignsCopyResponse = {
  /** @default 0 */
  succeeded?: number;
  message?: string;
  /** @default 0 */
  newCampaignId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignsCopyResponseSchema: Schema<CampaignsCopyResponse> = s.object<CampaignsCopyResponse>(
  {
    succeeded: s.defaulted(s.int(), 0),
    message: s.optional(s.string()),
    newCampaignId: s.defaulted(s.int(), 0),
  },
  { additionalProperties: s.json() },
);
