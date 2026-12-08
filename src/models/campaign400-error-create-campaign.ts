import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Campaign400ErrorCreateCampaign = {
  errors?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaign400ErrorCreateCampaignSchema: Schema<Campaign400ErrorCreateCampaign> =
  s.object<Campaign400ErrorCreateCampaign>(
    {
      errors: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
