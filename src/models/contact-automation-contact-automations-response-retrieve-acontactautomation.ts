import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksWithAutomationSchema, type LinksWithAutomation } from "./links-with-automation.js";

export type ContactAutomationContactAutomationsResponseRetrieveAContactautomation = {
  contact?: string;
  seriesid?: string;
  startid?: string;
  status?: string;
  batchid?: unknown;
  adddate?: string;
  remdate?: string;
  timespan?: string;
  lastblock?: string;
  lastlogid?: string;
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

export const contactAutomationContactAutomationsResponseRetrieveAContactautomationSchema: Schema<ContactAutomationContactAutomationsResponseRetrieveAContactautomation> =
  s.object<ContactAutomationContactAutomationsResponseRetrieveAContactautomation>(
    {
      contact: s.optional(s.string()),
      seriesid: s.optional(s.string()),
      startid: s.optional(s.string()),
      status: s.optional(s.string()),
      batchid: s.optional(s.unknown()),
      adddate: s.optional(s.string()),
      remdate: s.optional(s.string()),
      timespan: s.optional(s.string()),
      lastblock: s.optional(s.string()),
      lastlogid: s.optional(s.string()),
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
