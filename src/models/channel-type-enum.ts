import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `WHATSAPP` - Whatsapp
 * * `EMAIL` - Email
 * * `INSTAGRAM` - Instagram
 * * `FB_MESSENGER` - Fb Messenger
 * * `TELEGRAM` - Telegram
 * * `SMS` - Sms
 * * `VOICE` - Voice
 */
export const ChannelTypeEnum = {
  Whatsapp: "WHATSAPP",
  Email: "EMAIL",
  Instagram: "INSTAGRAM",
  FbMessenger: "FB_MESSENGER",
  Telegram: "TELEGRAM",
  Sms: "SMS",
  Voice: "VOICE",
} as const;
export type ChannelTypeEnum = (typeof ChannelTypeEnum)[keyof typeof ChannelTypeEnum] | (string & {});

export const channelTypeEnumSchema: EnumSchema<ChannelTypeEnum> = s.enumOf<ChannelTypeEnum>(ChannelTypeEnum);
