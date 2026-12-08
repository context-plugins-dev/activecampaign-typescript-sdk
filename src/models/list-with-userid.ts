import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3ListsApiSchema,
  type LinksActiveCampaignApiV3ListsApi,
} from "./links-active-campaign-api-v3-lists-api.js";

export type ListWithUserid = {
  stringid?: string;
  userid?: string;
  name?: string;
  cdate?: string;
  pUseTracking?: string;
  pUseAnalyticsRead?: string;
  pUseAnalyticsLink?: string;
  pUseTwitter?: string;
  pUseFacebook?: string;
  pEmbedImage?: string;
  pUseCaptcha?: string;
  sendLastBroadcast?: string;
  private?: string;
  analyticsDomains?: unknown;
  analyticsSource?: string;
  analyticsUa?: string;
  twitterToken?: string;
  twitterTokenSecret?: string;
  facebookSession?: unknown;
  carboncopy?: unknown;
  subscriptionNotify?: unknown;
  unsubscriptionNotify?: unknown;
  requireName?: string;
  getUnsubscribeReason?: string;
  toName?: string;
  optinoptout?: string;
  senderName?: string;
  senderAddr1?: string;
  senderAddr2?: string;
  senderCity?: string;
  senderState?: string;
  senderZip?: string;
  senderCountry?: string;
  senderPhone?: string;
  senderUrl?: string;
  senderReminder?: string;
  fulladdress?: string;
  optinmessageid?: string;
  optoutconf?: string;
  deletestamp?: unknown;
  udate?: unknown;
  links?: LinksActiveCampaignApiV3ListsApi;
  id?: string;
  user?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWithUseridSchema: Schema<ListWithUserid> = s.object<ListWithUserid>(
  {
    stringid: s.optional(s.string()),
    userid: s.optional(s.string()),
    name: s.optional(s.string()),
    cdate: s.optional(s.string()),
    pUseTracking: s.optional(s.string()),
    pUseAnalyticsRead: s.optional(s.string()),
    pUseAnalyticsLink: s.optional(s.string()),
    pUseTwitter: s.optional(s.string()),
    pUseFacebook: s.optional(s.string()),
    pEmbedImage: s.optional(s.string()),
    pUseCaptcha: s.optional(s.string()),
    sendLastBroadcast: s.optional(s.string()),
    private: s.optional(s.string()),
    analyticsDomains: s.optional(s.unknown()),
    analyticsSource: s.optional(s.string()),
    analyticsUa: s.optional(s.string()),
    twitterToken: s.optional(s.string()),
    twitterTokenSecret: s.optional(s.string()),
    facebookSession: s.optional(s.unknown()),
    carboncopy: s.optional(s.unknown()),
    subscriptionNotify: s.optional(s.unknown()),
    unsubscriptionNotify: s.optional(s.unknown()),
    requireName: s.optional(s.string()),
    getUnsubscribeReason: s.optional(s.string()),
    toName: s.optional(s.string()),
    optinoptout: s.optional(s.string()),
    senderName: s.optional(s.string()),
    senderAddr1: s.optional(s.string()),
    senderAddr2: s.optional(s.string()),
    senderCity: s.optional(s.string()),
    senderState: s.optional(s.string()),
    senderZip: s.optional(s.string()),
    senderCountry: s.optional(s.string()),
    senderPhone: s.optional(s.string()),
    senderUrl: s.optional(s.string()),
    senderReminder: s.optional(s.string()),
    fulladdress: s.optional(s.string()),
    optinmessageid: s.optional(s.string()),
    optoutconf: s.optional(s.string()),
    deletestamp: s.optional(s.unknown()),
    udate: s.optional(s.unknown()),
    links: s.optional(s.lazy(() => linksActiveCampaignApiV3ListsApiSchema)),
    id: s.optional(s.string()),
    user: s.optional(s.string()),
    _keysMap: {
      pUseTracking: "p_use_tracking",
      pUseAnalyticsRead: "p_use_analytics_read",
      pUseAnalyticsLink: "p_use_analytics_link",
      pUseTwitter: "p_use_twitter",
      pUseFacebook: "p_use_facebook",
      pEmbedImage: "p_embed_image",
      pUseCaptcha: "p_use_captcha",
      sendLastBroadcast: "send_last_broadcast",
      analyticsDomains: "analytics_domains",
      analyticsSource: "analytics_source",
      analyticsUa: "analytics_ua",
      twitterToken: "twitter_token",
      twitterTokenSecret: "twitter_token_secret",
      facebookSession: "facebook_session",
      subscriptionNotify: "subscription_notify",
      unsubscriptionNotify: "unsubscription_notify",
      requireName: "require_name",
      getUnsubscribeReason: "get_unsubscribe_reason",
      toName: "to_name",
      senderName: "sender_name",
      senderAddr1: "sender_addr1",
      senderAddr2: "sender_addr2",
      senderCity: "sender_city",
      senderState: "sender_state",
      senderZip: "sender_zip",
      senderCountry: "sender_country",
      senderPhone: "sender_phone",
      senderUrl: "sender_url",
      senderReminder: "sender_reminder",
    },
  },
  { additionalProperties: s.json() },
);
