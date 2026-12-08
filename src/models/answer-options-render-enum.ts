import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `BUTTONS` - Buttons
 * * `LIST` - List
 * * `EMOJIS` - Emojis
 * * `NUMBERS` - Numbers
 */
export const AnswerOptionsRenderEnum = {
  Buttons: "BUTTONS",
  List: "LIST",
  Emojis: "EMOJIS",
  Numbers: "NUMBERS",
} as const;
export type AnswerOptionsRenderEnum =
  | (typeof AnswerOptionsRenderEnum)[keyof typeof AnswerOptionsRenderEnum]
  | (string & {});

export const answerOptionsRenderEnumSchema: EnumSchema<AnswerOptionsRenderEnum> =
  s.enumOf<AnswerOptionsRenderEnum>(AnswerOptionsRenderEnum);
