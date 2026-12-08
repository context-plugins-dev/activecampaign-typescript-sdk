import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Submitdata = {
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const submitdataSchema: Schema<Submitdata> = s.object<Submitdata>(
  {
    url: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
