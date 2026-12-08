import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactAutomationContactAutomationsResponseRetrieveAContactautomationSchema,
  type ContactAutomationContactAutomationsResponseRetrieveAContactautomation,
} from "./contact-automation-contact-automations-response-retrieve-acontactautomation.js";

export type ContactAutomationsResponseRetrieveAContactautomation = {
  contactAutomation?: ContactAutomationContactAutomationsResponseRetrieveAContactautomation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAutomationsResponseRetrieveAContactautomationSchema: Schema<ContactAutomationsResponseRetrieveAContactautomation> =
  s.object<ContactAutomationsResponseRetrieveAContactautomation>(
    {
      contactAutomation: s.optional(
        s.lazy(() => contactAutomationContactAutomationsResponseRetrieveAContactautomationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
