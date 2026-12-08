import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListGroups403Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroups403ErrorSchema: Schema<ListGroups403Error> = s.object<ListGroups403Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
