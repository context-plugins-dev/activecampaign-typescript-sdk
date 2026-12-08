import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `ANY` - Any
 * * `FREE_TEXT` - Free Text
 * * `SINGLE_OPTION` - Single Option
 * * `NUMBER` - Number
 * * `URL` - Url
 * * `EMAIL` - Email
 * * `FILE` - File
 * * `DOCUMENT` - Document
 * * `VIDEO` - Video
 * * `IMAGE` - Image
 * * `PHONE` - Phone
 * * `DATE` - Date
 * * `TIME` - Time
 * * `DATETIME` - Datetime
 * * `BOOL` - Bool
 * * `LOCATION` - Location
 */
export const AnswerTypeEnum = {
  Any: "ANY",
  FreeText: "FREE_TEXT",
  SingleOption: "SINGLE_OPTION",
  Number: "NUMBER",
  Url: "URL",
  Email: "EMAIL",
  File: "FILE",
  Document: "DOCUMENT",
  Video: "VIDEO",
  Image: "IMAGE",
  Phone: "PHONE",
  Date: "DATE",
  Time: "TIME",
  Datetime: "DATETIME",
  Bool: "BOOL",
  Location: "LOCATION",
} as const;
export type AnswerTypeEnum = (typeof AnswerTypeEnum)[keyof typeof AnswerTypeEnum] | (string & {});

export const answerTypeEnumSchema: EnumSchema<AnswerTypeEnum> = s.enumOf<AnswerTypeEnum>(AnswerTypeEnum);
