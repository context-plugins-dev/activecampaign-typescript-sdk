import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OptOut = {
  Yes: "yes",
  No: "no",
} as const;
export type OptOut = (typeof OptOut)[keyof typeof OptOut] | (string & {});

export const optOutSchema: EnumSchema<OptOut> = s.enumOf<OptOut>(OptOut);
