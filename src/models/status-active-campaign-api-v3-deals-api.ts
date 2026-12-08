import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** 0 - Active status, 1 - Disabled status */
export const StatusActiveCampaignApiV3DealsApi = {
  _0: "0",
  _1: "1",
} as const;
export type StatusActiveCampaignApiV3DealsApi =
  | (typeof StatusActiveCampaignApiV3DealsApi)[keyof typeof StatusActiveCampaignApiV3DealsApi]
  | (string & {});

export const statusActiveCampaignApiV3DealsApiSchema: EnumSchema<StatusActiveCampaignApiV3DealsApi> =
  s.enumOf<StatusActiveCampaignApiV3DealsApi>(StatusActiveCampaignApiV3DealsApi);
