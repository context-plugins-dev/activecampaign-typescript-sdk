import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3MessagesApiSchema,
  type LinksActiveCampaignApiV3MessagesApi,
} from "./links-active-campaign-api-v3-messages-api.js";

export type MessageMessagesResponse = {
  fromname?: string;
  fromemail?: string;
  reply2?: string;
  subject?: string;
  preheaderText?: string;
  text?: string;
  html?: string;
  links?: LinksActiveCampaignApiV3MessagesApi;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageMessagesResponseSchema: Schema<MessageMessagesResponse> =
  s.object<MessageMessagesResponse>(
    {
      fromname: s.optional(s.string()),
      fromemail: s.optional(s.string()),
      reply2: s.optional(s.string()),
      subject: s.optional(s.string()),
      preheaderText: s.optional(s.string()),
      text: s.optional(s.string()),
      html: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksActiveCampaignApiV3MessagesApiSchema)),
      id: s.optional(s.string()),
      _keysMap: {
        preheaderText: "preheader_text",
      },
    },
    { additionalProperties: s.json() },
  );
