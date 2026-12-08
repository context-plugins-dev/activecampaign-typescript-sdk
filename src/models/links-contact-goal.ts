import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksContactGoal = {
  goal?: string;
  automation?: string;
  contact?: string;
  contactAutomation?: string;
  contactGoalLists?: string;
  contactGoalTags?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksContactGoalSchema: Schema<LinksContactGoal> = s.object<LinksContactGoal>(
  {
    goal: s.optional(s.string()),
    automation: s.optional(s.string()),
    contact: s.optional(s.string()),
    contactAutomation: s.optional(s.string()),
    contactGoalLists: s.optional(s.string()),
    contactGoalTags: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
