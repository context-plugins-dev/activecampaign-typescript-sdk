import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type ErrorListsExclusions422Error = {
  /** @default 0 */
  status?: number;
  title?: string;
  detail?: string;
  source?: Source;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorListsExclusions422ErrorSchema: Schema<ErrorListsExclusions422Error> =
  s.object<ErrorListsExclusions422Error>(
    {
      status: s.defaulted(s.int(), 0),
      title: s.optional(s.string()),
      detail: s.optional(s.string()),
      source: s.optional(s.lazy(() => sourceSchema)),
    },
    { additionalProperties: s.json() },
  );
