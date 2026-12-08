import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `NEW` - New
 * * `ACTIVE` - Active
 * * `INACTIVE` - Inactive
 */
export const ChannelStatusEnum = {
  New: "NEW",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type ChannelStatusEnum = (typeof ChannelStatusEnum)[keyof typeof ChannelStatusEnum] | (string & {});

export const channelStatusEnumSchema: EnumSchema<ChannelStatusEnum> =
  s.enumOf<ChannelStatusEnum>(ChannelStatusEnum);
