import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksWithAutomationSchema, type LinksWithAutomation } from "./links-with-automation.js";

export type ContactAutomation = {
  contact?: string;
  seriesid?: string;
  startid?: string;
  status?: string;
  adddate?: string;
  remdate?: unknown;
  timespan?: unknown;
  lastblock?: string;
  lastdate?: string;
  completedElements?: string;
  totalElements?: string;
  /** @default 0 */
  completed?: number;
  /** @default 0 */
  completeValue?: number;
  links?: LinksWithAutomation;
  id?: string;
  automation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAutomationSchema: Schema<ContactAutomation> = s.object<ContactAutomation>(
  {
    contact: s.optional(s.string()),
    seriesid: s.optional(s.string()),
    startid: s.optional(s.string()),
    status: s.optional(s.string()),
    adddate: s.optional(s.string()),
    remdate: s.optional(s.unknown()),
    timespan: s.optional(s.unknown()),
    lastblock: s.optional(s.string()),
    lastdate: s.optional(s.string()),
    completedElements: s.optional(s.string()),
    totalElements: s.optional(s.string()),
    completed: s.defaulted(s.int(), 0),
    completeValue: s.defaulted(s.int(), 0),
    links: s.optional(s.lazy(() => linksWithAutomationSchema)),
    id: s.optional(s.string()),
    automation: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
