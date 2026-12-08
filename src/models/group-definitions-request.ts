import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupDefinitionsRequest = {
  groupDefinition?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupDefinitionsRequestSchema: Schema<GroupDefinitionsRequest> =
  s.object<GroupDefinitionsRequest>(
    {
      groupDefinition: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
