import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksContactList = {
  automation?: string;
  list?: string;
  contact?: string;
  form?: string;
  autosyncLog?: string;
  campaign?: string;
  unsubscribeAutomation?: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksContactListSchema: Schema<LinksContactList> = s.object<LinksContactList>(
  {
    automation: s.optional(s.string()),
    list: s.optional(s.string()),
    contact: s.optional(s.string()),
    form: s.optional(s.string()),
    autosyncLog: s.optional(s.string()),
    campaign: s.optional(s.string()),
    unsubscribeAutomation: s.optional(s.string()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
