import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactGoalSchema, type ContactGoal } from "./contact-goal.js";

export type ContactsContactGoalsResponse = {
  contactGoals?: ContactGoal[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsContactGoalsResponseSchema: Schema<ContactsContactGoalsResponse> =
  s.object<ContactsContactGoalsResponse>(
    {
      contactGoals: s.optional(s.array(s.lazy(() => contactGoalSchema))),
    },
    { additionalProperties: s.json() },
  );
