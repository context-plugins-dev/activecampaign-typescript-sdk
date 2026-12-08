import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CampaignRequest = {
  name: string;
  type: string;
  /** @default false */
  canSplitContent?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignRequestSchema: Schema<CampaignRequest> = s.object<CampaignRequest>(
  {
    name: s.string(),
    type: s.string(),
    canSplitContent: s.defaulted(s.boolean(), false),
  },
  { additionalProperties: s.json() },
);
