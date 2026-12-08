import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ParametersApiViolation = unknown[] | Record<string, unknown>;

export const parametersApiViolationSchema: Schema<ParametersApiViolation> = s.of<ParametersApiViolation>(
  s.union([s.array(s.unknown()), s.record(s.string(), s.unknown())]),
);
