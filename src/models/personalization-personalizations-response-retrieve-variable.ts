import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PersonalizationPersonalizationsResponseRetrieveVariable = {
  name?: string;
  tag?: string;
  format?: string;
  content?: string;
  listIds?: string;
  listNames?: string;
  listsCount?: string;
  links?: unknown[];
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const personalizationPersonalizationsResponseRetrieveVariableSchema: Schema<PersonalizationPersonalizationsResponseRetrieveVariable> =
  s.object<PersonalizationPersonalizationsResponseRetrieveVariable>(
    {
      name: s.optional(s.string()),
      tag: s.optional(s.string()),
      format: s.optional(s.string()),
      content: s.optional(s.string()),
      listIds: s.optional(s.string()),
      listNames: s.optional(s.string()),
      listsCount: s.optional(s.string()),
      links: s.optional(s.array(s.unknown())),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
