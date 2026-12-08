import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3MessagesApiSchema,
  type LinksActiveCampaignApiV3MessagesApi,
} from "./links-active-campaign-api-v3-messages-api.js";

export type MessageMessagesResponseUpdateAMessage = {
  userid?: string;
  edInstanceid?: string;
  edVersion?: string;
  cdate?: string;
  mdate?: string;
  name?: string;
  fromname?: string;
  fromemail?: string;
  reply2?: string;
  priority?: string;
  charset?: string;
  encoding?: string;
  format?: string;
  subject?: string;
  preheaderText?: string;
  text?: string;
  html?: string;
  htmlfetch?: string;
  textfetch?: string;
  hidden?: string;
  previewMime?: string;
  previewData?: unknown;
  hasPredictiveContent?: string;
  links?: LinksActiveCampaignApiV3MessagesApi;
  id?: string;
  user?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageMessagesResponseUpdateAMessageSchema: Schema<MessageMessagesResponseUpdateAMessage> =
  s.object<MessageMessagesResponseUpdateAMessage>(
    {
      userid: s.optional(s.string()),
      edInstanceid: s.optional(s.string()),
      edVersion: s.optional(s.string()),
      cdate: s.optional(s.string()),
      mdate: s.optional(s.string()),
      name: s.optional(s.string()),
      fromname: s.optional(s.string()),
      fromemail: s.optional(s.string()),
      reply2: s.optional(s.string()),
      priority: s.optional(s.string()),
      charset: s.optional(s.string()),
      encoding: s.optional(s.string()),
      format: s.optional(s.string()),
      subject: s.optional(s.string()),
      preheaderText: s.optional(s.string()),
      text: s.optional(s.string()),
      html: s.optional(s.string()),
      htmlfetch: s.optional(s.string()),
      textfetch: s.optional(s.string()),
      hidden: s.optional(s.string()),
      previewMime: s.optional(s.string()),
      previewData: s.optional(s.unknown()),
      hasPredictiveContent: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksActiveCampaignApiV3MessagesApiSchema)),
      id: s.optional(s.string()),
      user: s.optional(s.unknown()),
      _keysMap: {
        edInstanceid: "ed_instanceid",
        edVersion: "ed_version",
        preheaderText: "preheader_text",
        previewMime: "preview_mime",
        previewData: "preview_data",
        hasPredictiveContent: "has_predictive_content",
      },
    },
    { additionalProperties: s.json() },
  );
