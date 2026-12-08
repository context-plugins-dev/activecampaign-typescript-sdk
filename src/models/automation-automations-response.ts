import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksAutomationSchema, type LinksAutomation } from "./links-automation.js";

export type AutomationAutomationsResponse = {
  name?: string;
  cdate?: string;
  mdate?: string;
  userid?: string;
  status?: string;
  entered?: string;
  exited?: string;
  hidden?: string;
  entitlementsViolation?: string;
  source?: string;
  description?: string;
  exitOnUnsubscribe?: string;
  exitOnConversion?: string;
  multientry?: string;
  links?: LinksAutomation;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automationAutomationsResponseSchema: Schema<AutomationAutomationsResponse> =
  s.object<AutomationAutomationsResponse>(
    {
      name: s.optional(s.string()),
      cdate: s.optional(s.string()),
      mdate: s.optional(s.string()),
      userid: s.optional(s.string()),
      status: s.optional(s.string()),
      entered: s.optional(s.string()),
      exited: s.optional(s.string()),
      hidden: s.optional(s.string()),
      entitlementsViolation: s.optional(s.string()),
      source: s.optional(s.string()),
      description: s.optional(s.string()),
      exitOnUnsubscribe: s.optional(s.string()),
      exitOnConversion: s.optional(s.string()),
      multientry: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksAutomationSchema)),
      id: s.optional(s.string()),
      _keysMap: {
        entitlementsViolation: "entitlements_violation",
        exitOnUnsubscribe: "exit_on_unsubscribe",
        exitOnConversion: "exit_on_conversion",
      },
    },
    { additionalProperties: s.json() },
  );
