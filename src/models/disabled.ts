import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** 1 is for disabled and 0 is for active outcome. */
export const Disabled = {
  _0Or1: "0 or 1",
} as const;
export type Disabled = (typeof Disabled)[keyof typeof Disabled] | (string & {});

export const disabledSchema: EnumSchema<Disabled> = s.enumOf<Disabled>(Disabled);
