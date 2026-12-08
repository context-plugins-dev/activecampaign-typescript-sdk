import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeMatchAllDataDo = {
  MatchAll: "matchAll",
} as const;
export type TypeMatchAllDataDo = (typeof TypeMatchAllDataDo)[keyof typeof TypeMatchAllDataDo] | (string & {});

export const typeMatchAllDataDoSchema: EnumSchema<TypeMatchAllDataDo> =
  s.enumOf<TypeMatchAllDataDo>(TypeMatchAllDataDo);
