import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportInfoResponse = {
  status?: string;
  success?: string[];
  failure?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importInfoResponseSchema: Schema<ImportInfoResponse> = s.object<ImportInfoResponse>(
  {
    status: s.optional(s.string()),
    success: s.optional(s.array(s.string())),
    failure: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
