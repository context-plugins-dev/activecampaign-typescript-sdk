import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksContactTagSchema, type LinksContactTag } from "./links-contact-tag.js";

export type ContactTagContactTagsResponse = {
  cdate?: string;
  contact?: string;
  id?: string;
  links?: LinksContactTag;
  tag?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactTagContactTagsResponseSchema: Schema<ContactTagContactTagsResponse> =
  s.object<ContactTagContactTagsResponse>(
    {
      cdate: s.optional(s.string()),
      contact: s.optional(s.string()),
      id: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksContactTagSchema)),
      tag: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
