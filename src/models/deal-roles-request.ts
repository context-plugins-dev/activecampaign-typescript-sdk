import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DealRolesRequest = {
  /** Title for the new deal role */
  title?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealRolesRequestSchema: Schema<DealRolesRequest> = s.object<DealRolesRequest>(
  {
    title: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
