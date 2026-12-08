import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksGroup = {
  userGroups?: string;
  groupLimit?: string;
  dealGroupGroups?: string;
  listGroups?: string;
  addressGroups?: string;
  automationGroups?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksGroupSchema: Schema<LinksGroup> = s.object<LinksGroup>(
  {
    userGroups: s.optional(s.string()),
    groupLimit: s.optional(s.string()),
    dealGroupGroups: s.optional(s.string()),
    listGroups: s.optional(s.string()),
    addressGroups: s.optional(s.string()),
    automationGroups: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
