import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksGroupDefinition = {
  groupMembers?: string;
  groupType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksGroupDefinitionSchema: Schema<LinksGroupDefinition> = s.object<LinksGroupDefinition>(
  {
    groupMembers: s.optional(s.string()),
    groupType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
