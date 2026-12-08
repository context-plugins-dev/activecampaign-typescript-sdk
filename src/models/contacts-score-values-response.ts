import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scoreValueSchema, type ScoreValue } from "./score-value.js";

export type ContactsScoreValuesResponse = {
  scoreValues?: ScoreValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsScoreValuesResponseSchema: Schema<ContactsScoreValuesResponse> =
  s.object<ContactsScoreValuesResponse>(
    {
      scoreValues: s.optional(s.array(s.lazy(() => scoreValueSchema))),
    },
    { additionalProperties: s.json() },
  );
