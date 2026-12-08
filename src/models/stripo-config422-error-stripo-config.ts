import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorStripoConfig422ErrorSchema,
  type ErrorStripoConfig422Error,
} from "./error-stripo-config422-error.js";

export type StripoConfig422ErrorStripoConfig = {
  errors?: ErrorStripoConfig422Error[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stripoConfig422ErrorStripoConfigSchema: Schema<StripoConfig422ErrorStripoConfig> =
  s.object<StripoConfig422ErrorStripoConfig>(
    {
      errors: s.optional(s.array(s.lazy(() => errorStripoConfig422ErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
