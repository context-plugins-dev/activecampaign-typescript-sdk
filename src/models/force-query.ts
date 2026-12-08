import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ForceQuery = {
  _0: 0,
  _1: 1,
} as const;
export type ForceQuery = (typeof ForceQuery)[keyof typeof ForceQuery] | (number & {});

export const forceQuerySchema: EnumSchema<ForceQuery> = s.enumOf<ForceQuery>(ForceQuery);
