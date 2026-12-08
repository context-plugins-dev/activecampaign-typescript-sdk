import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { blankEnumSchema } from "../blank-enum.js";
import { timeWindowTypeEnumSchema } from "../time-window-type-enum.js";

export type TimeWindowType = unknown;

export const timeWindowTypeSchema: Schema<TimeWindowType> = s.of<TimeWindowType>(
  s.union([s.lazy(() => timeWindowTypeEnumSchema), s.lazy(() => blankEnumSchema), s.unknown()]),
);
