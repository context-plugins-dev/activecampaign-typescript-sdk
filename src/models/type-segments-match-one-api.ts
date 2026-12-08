import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeSegmentsMatchOneApi = {
  Match: "match",
} as const;
export type TypeSegmentsMatchOneApi =
  | (typeof TypeSegmentsMatchOneApi)[keyof typeof TypeSegmentsMatchOneApi]
  | (string & {});

export const typeSegmentsMatchOneApiSchema: EnumSchema<TypeSegmentsMatchOneApi> =
  s.enumOf<TypeSegmentsMatchOneApi>(TypeSegmentsMatchOneApi);
