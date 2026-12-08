import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactTagSchema, type ContactTag } from "./contact-tag.js";

export type ContactTagsRequest = {
  contactTag?: ContactTag;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactTagsRequestSchema: Schema<ContactTagsRequest> = s.object<ContactTagsRequest>(
  {
    contactTag: s.optional(s.lazy(() => contactTagSchema)),
  },
  { additionalProperties: s.json() },
);
