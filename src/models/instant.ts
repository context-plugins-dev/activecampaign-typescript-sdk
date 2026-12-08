import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Instant = {
  Member: "",
} as const;
export type Instant = (typeof Instant)[keyof typeof Instant] | (string & {});

export const instantSchema: EnumSchema<Instant> = s.enumOf<Instant>(Instant);
