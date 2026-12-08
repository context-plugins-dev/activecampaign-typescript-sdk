import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactAutomationContactAutomationsRequestSchema,
  type ContactAutomationContactAutomationsRequest,
} from "./contact-automation-contact-automations-request.js";

export type ContactAutomationsRequest = {
  contactAutomation?: ContactAutomationContactAutomationsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAutomationsRequestSchema: Schema<ContactAutomationsRequest> =
  s.object<ContactAutomationsRequest>(
    {
      contactAutomation: s.optional(s.lazy(() => contactAutomationContactAutomationsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
