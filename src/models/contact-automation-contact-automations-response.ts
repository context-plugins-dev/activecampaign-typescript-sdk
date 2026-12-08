import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksWithAutomationSchema, type LinksWithAutomation } from "./links-with-automation.js";

export type ContactAutomationContactAutomationsResponse = {
  contact?: string;
  seriesid?: string;
  /** @default 0 */
  startid?: number;
  /** @default 0 */
  status?: number;
  lastblock?: string;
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

export const contactAutomationContactAutomationsResponseSchema: Schema<ContactAutomationContactAutomationsResponse> =
  s.object<ContactAutomationContactAutomationsResponse>(
    {
      contact: s.optional(s.string()),
      seriesid: s.optional(s.string()),
      startid: s.defaulted(s.int(), 0),
      status: s.defaulted(s.int(), 0),
      lastblock: s.optional(s.string()),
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
