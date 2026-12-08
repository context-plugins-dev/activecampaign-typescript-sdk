import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { apiViolationSchema, type ApiViolation } from "../api-violation.js";

export type Violations = ApiViolation[] | Record<string, ApiViolation> | null;

export const violationsSchema: Schema<Violations> = s.of<Violations>(
  s.nullable(
    s.union([
      s.array(s.lazy(() => apiViolationSchema)),
      s.record(
        s.string(),
        s.lazy(() => apiViolationSchema),
      ),
    ]),
  ),
);
