import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksMessageSchema, type LinksMessage } from "./links-message.js";

export type MessageMessagesResponseRetrieveAMessage = {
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
  previewData?: string;
  links?: LinksMessage;
  id?: string;
  user?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageMessagesResponseRetrieveAMessageSchema: Schema<MessageMessagesResponseRetrieveAMessage> =
  s.object<MessageMessagesResponseRetrieveAMessage>(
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
      previewData: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksMessageSchema)),
      id: s.optional(s.string()),
      user: s.optional(s.string()),
      _keysMap: {
        edInstanceid: "ed_instanceid",
        edVersion: "ed_version",
        preheaderText: "preheader_text",
        previewMime: "preview_mime",
        previewData: "preview_data",
      },
    },
    { additionalProperties: s.json() },
  );
