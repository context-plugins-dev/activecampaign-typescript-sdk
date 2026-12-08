import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `ANY_RESPONSE` - Any Response
 * * `BUTTON_RESPONSE` - Button Response
 * * `CONTINUE` - Continue
 */
export const NextActionEnum = {
  AnyResponse: "ANY_RESPONSE",
  ButtonResponse: "BUTTON_RESPONSE",
  Continue: "CONTINUE",
} as const;
export type NextActionEnum = (typeof NextActionEnum)[keyof typeof NextActionEnum] | (string & {});

export const nextActionEnumSchema: EnumSchema<NextActionEnum> = s.enumOf<NextActionEnum>(NextActionEnum);
