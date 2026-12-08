import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PersonalizationPersonalizationsResponse = {
  tag?: string;
  name?: string;
  format?: string;
  content?: string;
  listids?: string;
  userid?: string;
  links?: unknown[];
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const personalizationPersonalizationsResponseSchema: Schema<PersonalizationPersonalizationsResponse> =
  s.object<PersonalizationPersonalizationsResponse>(
    {
      tag: s.optional(s.string()),
      name: s.optional(s.string()),
      format: s.optional(s.string()),
      content: s.optional(s.string()),
      listids: s.optional(s.string()),
      userid: s.optional(s.string()),
      links: s.optional(s.array(s.unknown())),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
