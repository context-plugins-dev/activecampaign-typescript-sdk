import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactAutomationContactAutomationsResponseListAllContactAutomationsSchema,
  type ContactAutomationContactAutomationsResponseListAllContactAutomations,
} from "./contact-automation-contact-automations-response-list-all-contact-automations.js";
import {
  metaContactAutomationsResponseSchema,
  type MetaContactAutomationsResponse,
} from "./meta-contact-automations-response.js";

export type ContactAutomationsResponseListAllContactAutomations = {
  contactAutomations?: ContactAutomationContactAutomationsResponseListAllContactAutomations[];
  meta?: MetaContactAutomationsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAutomationsResponseListAllContactAutomationsSchema: Schema<ContactAutomationsResponseListAllContactAutomations> =
  s.object<ContactAutomationsResponseListAllContactAutomations>(
    {
      contactAutomations: s.optional(
        s.array(s.lazy(() => contactAutomationContactAutomationsResponseListAllContactAutomationsSchema)),
      ),
      meta: s.optional(s.lazy(() => metaContactAutomationsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
