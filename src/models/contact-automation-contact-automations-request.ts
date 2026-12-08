import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactAutomationContactAutomationsRequest = {
  /** Contact ID of the Contact, to be linked to the contactAutomation */
  contact: number;
  /** Automation ID of the automation, to be linked to the contactAutomation */
  automation: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAutomationContactAutomationsRequestSchema: Schema<ContactAutomationContactAutomationsRequest> =
  s.object<ContactAutomationContactAutomationsRequest>(
    {
      contact: s.int(),
      automation: s.int(),
    },
    { additionalProperties: s.json() },
  );
