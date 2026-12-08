import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `0` - Monday
 * * `1` - Tuesday
 * * `2` - Wednesday
 * * `3` - Thursday
 * * `4` - Friday
 * * `5` - Saturday
 * * `6` - Sunday
 */
export const WeekdayEnum = {
  _0: 0,
  _1: 1,
  _2: 2,
  _3: 3,
  _4: 4,
  _5: 5,
  _6: 6,
} as const;
export type WeekdayEnum = (typeof WeekdayEnum)[keyof typeof WeekdayEnum] | (number & {});

export const weekdayEnumSchema: EnumSchema<WeekdayEnum> = s.enumOf<WeekdayEnum>(WeekdayEnum);
