import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListGroups403ErrorCreateAListGroupPermission = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroups403ErrorCreateAListGroupPermissionSchema: Schema<ListGroups403ErrorCreateAListGroupPermission> =
  s.object<ListGroups403ErrorCreateAListGroupPermission>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
