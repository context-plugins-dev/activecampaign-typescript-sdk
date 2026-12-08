import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type Error = {
  title?: string;
  detail?: string;
  code?: string;
  source?: Source;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorSchema: Schema<Error> = s.object<Error>(
  {
    title: s.optional(s.string()),
    detail: s.optional(s.string()),
    code: s.optional(s.string()),
    source: s.optional(s.lazy(() => sourceSchema)),
  },
  { additionalProperties: s.json() },
);
