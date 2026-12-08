import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksContactListSchema, type LinksContactList } from "./links-contact-list.js";

export type ContactListContactsContactListsResponse = {
  contact?: string;
  list?: string;
  form?: unknown;
  seriesid?: string;
  sdate?: string;
  udate?: string;
  status?: string;
  responder?: string;
  sync?: string;
  unsubreason?: unknown;
  campaign?: unknown;
  message?: unknown;
  firstName?: string;
  lastName?: string;
  ip4Sub?: string;
  sourceid?: string;
  autosyncLog?: unknown;
  ip4Last?: string;
  ip4Unsub?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  createdBy?: unknown;
  updatedBy?: unknown;
  unsubscribeAutomation?: unknown;
  links?: LinksContactList;
  id?: string;
  automation?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactListContactsContactListsResponseSchema: Schema<ContactListContactsContactListsResponse> =
  s.object<ContactListContactsContactListsResponse>(
    {
      contact: s.optional(s.string()),
      list: s.optional(s.string()),
      form: s.optional(s.unknown()),
      seriesid: s.optional(s.string()),
      sdate: s.optional(s.string()),
      udate: s.optional(s.string()),
      status: s.optional(s.string()),
      responder: s.optional(s.string()),
      sync: s.optional(s.string()),
      unsubreason: s.optional(s.unknown()),
      campaign: s.optional(s.unknown()),
      message: s.optional(s.unknown()),
      firstName: s.optional(s.string()),
      lastName: s.optional(s.string()),
      ip4Sub: s.optional(s.string()),
      sourceid: s.optional(s.string()),
      autosyncLog: s.optional(s.unknown()),
      ip4Last: s.optional(s.string()),
      ip4Unsub: s.optional(s.string()),
      createdTimestamp: s.optional(s.string()),
      updatedTimestamp: s.optional(s.string()),
      createdBy: s.optional(s.unknown()),
      updatedBy: s.optional(s.unknown()),
      unsubscribeAutomation: s.optional(s.unknown()),
      links: s.optional(s.lazy(() => linksContactListSchema)),
      id: s.optional(s.string()),
      automation: s.optional(s.unknown()),
      _keysMap: {
        firstName: "first_name",
        lastName: "last_name",
        ip4Last: "ip4_last",
        createdTimestamp: "created_timestamp",
        updatedTimestamp: "updated_timestamp",
        createdBy: "created_by",
        updatedBy: "updated_by",
      },
    },
    { additionalProperties: s.json() },
  );
