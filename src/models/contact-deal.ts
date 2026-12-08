import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksContactDealSchema, type LinksContactDeal } from "./links-contact-deal.js";

export type ContactDeal = {
  deal?: string;
  contact?: string;
  role?: unknown;
  cdate?: string;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  createdBy?: unknown;
  updatedBy?: unknown;
  links?: LinksContactDeal;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDealSchema: Schema<ContactDeal> = s.object<ContactDeal>(
  {
    deal: s.optional(s.string()),
    contact: s.optional(s.string()),
    role: s.optional(s.unknown()),
    cdate: s.optional(s.string()),
    createdTimestamp: s.optional(s.string()),
    updatedTimestamp: s.optional(s.string()),
    createdBy: s.optional(s.unknown()),
    updatedBy: s.optional(s.unknown()),
    links: s.optional(s.lazy(() => linksContactDealSchema)),
    id: s.optional(s.string()),
    _keysMap: {
      createdTimestamp: "created_timestamp",
      updatedTimestamp: "updated_timestamp",
      createdBy: "created_by",
      updatedBy: "updated_by",
    },
  },
  { additionalProperties: s.json() },
);
