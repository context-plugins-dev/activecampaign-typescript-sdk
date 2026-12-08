import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Cfield = {
  type?: string;
  header?: string;
  class?: string;
  requiredOptions?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cfieldSchema: Schema<Cfield> = s.object<Cfield>(
  {
    type: s.optional(s.string()),
    header: s.optional(s.string()),
    class: s.optional(s.string()),
    requiredOptions: s.optional(s.record(s.string(), s.unknown())),
    _keysMap: {
      requiredOptions: "required_options",
    },
  },
  { additionalProperties: s.json() },
);
