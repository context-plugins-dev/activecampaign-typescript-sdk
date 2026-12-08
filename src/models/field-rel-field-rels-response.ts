import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldRelFieldRelsResponse = {
  /** @default 0 */
  relid?: number;
  /** @default 0 */
  field?: number;
  cdate?: string;
  links?: unknown[];
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldRelFieldRelsResponseSchema: Schema<FieldRelFieldRelsResponse> =
  s.object<FieldRelFieldRelsResponse>(
    {
      relid: s.defaulted(s.int(), 0),
      field: s.defaulted(s.int(), 0),
      cdate: s.optional(s.string()),
      links: s.optional(s.array(s.unknown())),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
