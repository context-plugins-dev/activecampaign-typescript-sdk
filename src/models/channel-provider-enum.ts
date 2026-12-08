import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `META_CLOUD_API` - Meta Cloud Api
 * * `TECH_PROVIDER_CLOUD_API` - Tech Provider Cloud Api
 * * `D360_CLOUD_API` - D360 Cloud Api
 * * `360DIALOG` - Dialog360
 */
export const ChannelProviderEnum = {
  MetaCloudApi: "META_CLOUD_API",
  TechProviderCloudApi: "TECH_PROVIDER_CLOUD_API",
  D360CloudApi: "D360_CLOUD_API",
  _360Dialog: "360DIALOG",
} as const;
export type ChannelProviderEnum =
  | (typeof ChannelProviderEnum)[keyof typeof ChannelProviderEnum]
  | (string & {});

export const channelProviderEnumSchema: EnumSchema<ChannelProviderEnum> =
  s.enumOf<ChannelProviderEnum>(ChannelProviderEnum);
