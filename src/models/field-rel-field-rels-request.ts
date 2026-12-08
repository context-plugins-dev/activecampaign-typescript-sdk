import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldRelFieldRelsRequest = {
  /** ID of the field to create the relationship @default 8 */
  field?: number;
  /**
   * ID of the list to create the relationship (0 makes the field available on all lists)
   *
   * @default 2
   */
  relid?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldRelFieldRelsRequestSchema: Schema<FieldRelFieldRelsRequest> =
  s.object<FieldRelFieldRelsRequest>(
    {
      field: s.defaulted(s.int(), 8),
      relid: s.defaulted(s.int(), 2),
    },
    { additionalProperties: s.json() },
  );
