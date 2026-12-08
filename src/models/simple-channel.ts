import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelProviderEnumSchema, type ChannelProviderEnum } from "./channel-provider-enum.js";
import { channelStatusEnumSchema, type ChannelStatusEnum } from "./channel-status-enum.js";
import { channelTypeEnumSchema, type ChannelTypeEnum } from "./channel-type-enum.js";

export type SimpleChannel = {
  id: number;
  /**
   * * `WHATSAPP` - Whatsapp
   * * `EMAIL` - Email
   * * `INSTAGRAM` - Instagram
   * * `FB_MESSENGER` - Fb Messenger
   * * `TELEGRAM` - Telegram
   * * `SMS` - Sms
   * * `VOICE` - Voice
   */
  channelType?: ChannelTypeEnum;
  name?: string;
  channelId: string;
  /**
   * * `NEW` - New
   * * `ACTIVE` - Active
   * * `INACTIVE` - Inactive
   */
  status?: ChannelStatusEnum;
  createdOn?: Date;
  /**
   * * `META_CLOUD_API` - Meta Cloud Api
   * * `TECH_PROVIDER_CLOUD_API` - Tech Provider Cloud Api
   * * `D360_CLOUD_API` - D360 Cloud Api
   * * `360DIALOG` - Dialog360
   */
  channelProvider?: ChannelProviderEnum;
  isSandbox?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const simpleChannelProperties: s.Shape<SimpleChannel> = {
  id: s.int(),
  channelType: s.optional(s.lazy(() => channelTypeEnumSchema)),
  name: s.optional(s.string()),
  channelId: s.string(),
  status: s.optional(s.lazy(() => channelStatusEnumSchema)),
  createdOn: s.optional(s.dateTime()),
  channelProvider: s.optional(s.lazy(() => channelProviderEnumSchema)),
  isSandbox: s.optional(s.boolean()),
  _keysMap: {
    channelType: "channel_type",
    channelId: "channel_id",
    createdOn: "created_on",
    channelProvider: "channel_provider",
    isSandbox: "is_sandbox",
  },
};

export const simpleChannelInternalSchema: Schema<SimpleChannel> = s.object<SimpleChannel>(
  simpleChannelProperties,
  { additionalProperties: s.json() },
);

export const simpleChannelSchema: Schema<SimpleChannel> = s.lazySchema(() =>
  s.object<SimpleChannel>(
    {
      ...simpleChannelProperties,
      name: s.optional(s.string().check(s.maxLength(100))),
      channelId: s.string().check(s.maxLength(100)),
    },
    { additionalProperties: s.json() },
  ),
);
