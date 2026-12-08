import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groupDefinitionGroupDefinitionsResponseSchema,
  type GroupDefinitionGroupDefinitionsResponse,
} from "./group-definition-group-definitions-response.js";

export type GroupDefinitionsResponse = {
  groupDefinition?: GroupDefinitionGroupDefinitionsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupDefinitionsResponseSchema: Schema<GroupDefinitionsResponse> =
  s.object<GroupDefinitionsResponse>(
    {
      groupDefinition: s.optional(s.lazy(() => groupDefinitionGroupDefinitionsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
