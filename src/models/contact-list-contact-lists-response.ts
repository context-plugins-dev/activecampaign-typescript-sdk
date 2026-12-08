import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksContactListSchema, type LinksContactList } from "./links-contact-list.js";

export type ContactListContactListsResponse = {
  contact?: string;
  list?: string;
  form?: unknown;
  seriesid?: string;
  sdate?: string;
  /** @default 0 */
  status?: number;
  responder?: string;
  sync?: string;
  unsubreason?: string;
  campaign?: unknown;
  message?: unknown;
  firstName?: string;
  lastName?: string;
  ip4Sub?: string;
  sourceid?: string;
  autosyncLog?: unknown;
  ip4Last?: string;
  ip4Unsub?: string;
  unsubscribeAutomation?: unknown;
  links?: LinksContactList;
  id?: string;
  automation?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactListContactListsResponseSchema: Schema<ContactListContactListsResponse> =
  s.object<ContactListContactListsResponse>(
    {
      contact: s.optional(s.string()),
      list: s.optional(s.string()),
      form: s.optional(s.unknown()),
      seriesid: s.optional(s.string()),
      sdate: s.optional(s.string()),
      status: s.defaulted(s.int(), 0),
      responder: s.optional(s.string()),
      sync: s.optional(s.string()),
      unsubreason: s.optional(s.string()),
      campaign: s.optional(s.unknown()),
      message: s.optional(s.unknown()),
      firstName: s.optional(s.string()),
      lastName: s.optional(s.string()),
      ip4Sub: s.optional(s.string()),
      sourceid: s.optional(s.string()),
      autosyncLog: s.optional(s.unknown()),
      ip4Last: s.optional(s.string()),
      ip4Unsub: s.optional(s.string()),
      unsubscribeAutomation: s.optional(s.unknown()),
      links: s.optional(s.lazy(() => linksContactListSchema)),
      id: s.optional(s.string()),
      automation: s.optional(s.unknown()),
      _keysMap: {
        firstName: "first_name",
        lastName: "last_name",
        ip4Last: "ip4_last",
      },
    },
    { additionalProperties: s.json() },
  );
