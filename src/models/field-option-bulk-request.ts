import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldOptionBulkRequest = {
  /** ID of the custom field to add options to */
  field: number;
  /** Name of the option */
  label?: string;
  /** Value of the option */
  value: string;
  /** Order for displaying the custom field option */
  orderid?: number;
  /** Whether or not this option is the default value */
  isdefault?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldOptionBulkRequestSchema: Schema<FieldOptionBulkRequest> = s.object<FieldOptionBulkRequest>(
  {
    field: s.int(),
    label: s.optional(s.string()),
    value: s.string(),
    orderid: s.optional(s.int()),
    isdefault: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
