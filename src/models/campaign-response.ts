import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CampaignResponse = {
  /** @default 0 */
  id?: number;
  name?: string;
  type?: string;
  /** @default true */
  canSplitContent?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignResponseSchema: Schema<CampaignResponse> = s.object<CampaignResponse>(
  {
    id: s.defaulted(s.int(), 0),
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    canSplitContent: s.defaulted(s.boolean(), true),
  },
  { additionalProperties: s.json() },
);
