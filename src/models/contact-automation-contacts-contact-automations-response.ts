import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksContactAutomationSchema, type LinksContactAutomation } from "./links-contact-automation.js";

export type ContactAutomationContactsContactAutomationsResponse = {
  contact?: string;
  seriesid?: string;
  startid?: string;
  status?: string;
  batchid?: string;
  adddate?: string;
  remdate?: string;
  timespan?: string;
  lastblock?: string;
  lastlogid?: string;
  lastdate?: string;
  inAls?: string;
  /** @default 0 */
  completedElements?: number;
  /** @default 0 */
  totalElements?: number;
  /** @default 0 */
  completed?: number;
  /** @default 0 */
  completeValue?: number;
  links?: LinksContactAutomation;
  id?: string;
  automation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAutomationContactsContactAutomationsResponseSchema: Schema<ContactAutomationContactsContactAutomationsResponse> =
  s.object<ContactAutomationContactsContactAutomationsResponse>(
    {
      contact: s.optional(s.string()),
      seriesid: s.optional(s.string()),
      startid: s.optional(s.string()),
      status: s.optional(s.string()),
      batchid: s.optional(s.string()),
      adddate: s.optional(s.string()),
      remdate: s.optional(s.string()),
      timespan: s.optional(s.string()),
      lastblock: s.optional(s.string()),
      lastlogid: s.optional(s.string()),
      lastdate: s.optional(s.string()),
      inAls: s.optional(s.string()),
      completedElements: s.defaulted(s.int(), 0),
      totalElements: s.defaulted(s.int(), 0),
      completed: s.defaulted(s.int(), 0),
      completeValue: s.defaulted(s.int(), 0),
      links: s.optional(s.lazy(() => linksContactAutomationSchema)),
      id: s.optional(s.string()),
      automation: s.optional(s.string()),
      _keysMap: {
        inAls: "in_als",
      },
    },
    { additionalProperties: s.json() },
  );
