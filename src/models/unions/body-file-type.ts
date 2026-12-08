import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { blankEnumSchema } from "../blank-enum.js";
import { bodyFileTypeEnumSchema } from "../body-file-type-enum.js";

export type BodyFileType = unknown;

export const bodyFileTypeSchema: Schema<BodyFileType> = s.of<BodyFileType>(
  s.union([s.lazy(() => bodyFileTypeEnumSchema), s.lazy(() => blankEnumSchema), s.unknown()]),
);
