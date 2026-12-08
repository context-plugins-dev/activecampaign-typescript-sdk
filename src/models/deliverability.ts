import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Deliverability = {
  Delivered: "delivered",
  Failed: "failed",
} as const;
export type Deliverability = (typeof Deliverability)[keyof typeof Deliverability] | (string & {});

export const deliverabilitySchema: EnumSchema<Deliverability> = s.enumOf<Deliverability>(Deliverability);
