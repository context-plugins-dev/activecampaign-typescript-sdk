import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeSegmentsMatchAllApi = {
  AdditionalCriteria: "additionalCriteria",
} as const;
export type TypeSegmentsMatchAllApi =
  | (typeof TypeSegmentsMatchAllApi)[keyof typeof TypeSegmentsMatchAllApi]
  | (string & {});

export const typeSegmentsMatchAllApiSchema: EnumSchema<TypeSegmentsMatchAllApi> =
  s.enumOf<TypeSegmentsMatchAllApi>(TypeSegmentsMatchAllApi);
