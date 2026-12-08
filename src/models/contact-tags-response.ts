import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactTagContactTagsResponseSchema,
  type ContactTagContactTagsResponse,
} from "./contact-tag-contact-tags-response.js";

export type ContactTagsResponse = {
  contactTag?: ContactTagContactTagsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactTagsResponseSchema: Schema<ContactTagsResponse> = s.object<ContactTagsResponse>(
  {
    contactTag: s.optional(s.lazy(() => contactTagContactTagsResponseSchema)),
  },
  { additionalProperties: s.json() },
);
