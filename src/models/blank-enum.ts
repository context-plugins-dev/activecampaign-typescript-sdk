import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BlankEnum = {
  Member: "",
} as const;
export type BlankEnum = (typeof BlankEnum)[keyof typeof BlankEnum] | (string & {});

export const blankEnumSchema: EnumSchema<BlankEnum> = s.enumOf<BlankEnum>(BlankEnum);
