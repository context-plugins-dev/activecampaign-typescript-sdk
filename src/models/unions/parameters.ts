import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { parametersApiViolationSchema, type ParametersApiViolation } from "./parameters-api-violation.js";

export type Parameters = ParametersApiViolation;

export const parametersSchema: Schema<Parameters> = s.of<Parameters>(
  s.union([s.lazy(() => parametersApiViolationSchema), s.record(s.string(), s.string())]),
);
