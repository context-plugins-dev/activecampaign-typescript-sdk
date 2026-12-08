import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksContactGoalSchema, type LinksContactGoal } from "./links-contact-goal.js";

export type ContactGoal = {
  goalid?: string;
  seriesid?: string;
  subscriberid?: string;
  subscriberseriesid?: string;
  timespan?: string;
  tstamp?: string;
  links?: LinksContactGoal;
  id?: string;
  goal?: string;
  automation?: string;
  contact?: string;
  contactAutomation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactGoalSchema: Schema<ContactGoal> = s.object<ContactGoal>(
  {
    goalid: s.optional(s.string()),
    seriesid: s.optional(s.string()),
    subscriberid: s.optional(s.string()),
    subscriberseriesid: s.optional(s.string()),
    timespan: s.optional(s.string()),
    tstamp: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksContactGoalSchema)),
    id: s.optional(s.string()),
    goal: s.optional(s.string()),
    automation: s.optional(s.string()),
    contact: s.optional(s.string()),
    contactAutomation: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
