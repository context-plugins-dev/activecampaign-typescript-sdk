import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksWithContactSchema, type LinksWithContact } from "./links-with-contact.js";

export type PlusAppend = {
  contact?: string;
  lastUpdatedRapleaf?: unknown;
  lastUpdatedFliptop?: unknown;
  lastUpdatedFullcontact?: unknown;
  imageUrl?: string;
  membershipsFacebook?: string;
  membershipsTwitter?: string;
  membershipsLinkedin?: string;
  links?: LinksWithContact;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const plusAppendSchema: Schema<PlusAppend> = s.object<PlusAppend>(
  {
    contact: s.optional(s.string()),
    lastUpdatedRapleaf: s.optional(s.unknown()),
    lastUpdatedFliptop: s.optional(s.unknown()),
    lastUpdatedFullcontact: s.optional(s.unknown()),
    imageUrl: s.optional(s.string()),
    membershipsFacebook: s.optional(s.string()),
    membershipsTwitter: s.optional(s.string()),
    membershipsLinkedin: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksWithContactSchema)),
    id: s.optional(s.string()),
    _keysMap: {
      lastUpdatedRapleaf: "last_updated_rapleaf",
      lastUpdatedFliptop: "last_updated_fliptop",
      lastUpdatedFullcontact: "last_updated_fullcontact",
    },
  },
  { additionalProperties: s.json() },
);
