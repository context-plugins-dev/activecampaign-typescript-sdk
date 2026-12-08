import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactAutomationContactsContactAutomationsResponseSchema,
  type ContactAutomationContactsContactAutomationsResponse,
} from "./contact-automation-contacts-contact-automations-response.js";

export type ContactsContactAutomationsResponse = {
  contactAutomations?: ContactAutomationContactsContactAutomationsResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactAutomationsResponseSchema: Schema<ContactsContactAutomationsResponse> =
  s.object<ContactsContactAutomationsResponse>(
    {
      contactAutomations: s.optional(
        s.array(s.lazy(() => contactAutomationContactsContactAutomationsResponseSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
