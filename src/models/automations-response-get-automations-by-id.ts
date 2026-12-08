import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automationAutomationsResponseSchema,
  type AutomationAutomationsResponse,
} from "./automation-automations-response.js";

export type AutomationsResponseGetAutomationsById = {
  automation?: AutomationAutomationsResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automationsResponseGetAutomationsByIdSchema: Schema<AutomationsResponseGetAutomationsById> =
  s.object<AutomationsResponseGetAutomationsById>(
    {
      automation: s.optional(s.array(s.lazy(() => automationAutomationsResponseSchema))),
    },
    { additionalProperties: s.json() },
  );
