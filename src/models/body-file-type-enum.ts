import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `URL` - Url
 * * `UPLOAD` - Upload
 */
export const BodyFileTypeEnum = {
  Url: "URL",
  Upload: "UPLOAD",
} as const;
export type BodyFileTypeEnum = (typeof BodyFileTypeEnum)[keyof typeof BodyFileTypeEnum] | (string & {});

export const bodyFileTypeEnumSchema: EnumSchema<BodyFileTypeEnum> =
  s.enumOf<BodyFileTypeEnum>(BodyFileTypeEnum);
