import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `IN_WORKING_HOURS` - In Working Hours
 * * `CUSTOM` - Custom
 */
export const TimeWindowTypeEnum = {
  InWorkingHours: "IN_WORKING_HOURS",
  Custom: "CUSTOM",
} as const;
export type TimeWindowTypeEnum = (typeof TimeWindowTypeEnum)[keyof typeof TimeWindowTypeEnum] | (string & {});

export const timeWindowTypeEnumSchema: EnumSchema<TimeWindowTypeEnum> =
  s.enumOf<TimeWindowTypeEnum>(TimeWindowTypeEnum);
