import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AllMessagesArr = {
  percentage?: string;
  percentage300?: string;
  edVersion?: string;
  subject?: string;
  fromname?: string;
  fromemail?: string;
  reply2?: string;
  preheaderText?: string;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allMessagesArrSchema: Schema<AllMessagesArr> = s.object<AllMessagesArr>(
  {
    percentage: s.optional(s.string()),
    percentage300: s.optional(s.string()),
    edVersion: s.optional(s.string()),
    subject: s.optional(s.string()),
    fromname: s.optional(s.string()),
    fromemail: s.optional(s.string()),
    reply2: s.optional(s.string()),
    preheaderText: s.optional(s.string()),
    id: s.optional(s.string()),
    _keysMap: {
      edVersion: "ed_version",
      preheaderText: "preheader_text",
    },
  },
  { additionalProperties: s.json() },
);
