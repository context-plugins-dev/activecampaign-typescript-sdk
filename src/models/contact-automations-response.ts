import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactAutomationContactAutomationsResponseSchema,
  type ContactAutomationContactAutomationsResponse,
} from "./contact-automation-contact-automations-response.js";
import {
  contactContactAutomationsResponseSchema,
  type ContactContactAutomationsResponse,
} from "./contact-contact-automations-response.js";

export type ContactAutomationsResponse = {
  contacts?: ContactContactAutomationsResponse[];
  contactAutomation?: ContactAutomationContactAutomationsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAutomationsResponseSchema: Schema<ContactAutomationsResponse> =
  s.object<ContactAutomationsResponse>(
    {
      contacts: s.optional(s.array(s.lazy(() => contactContactAutomationsResponseSchema))),
      contactAutomation: s.optional(s.lazy(() => contactAutomationContactAutomationsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
