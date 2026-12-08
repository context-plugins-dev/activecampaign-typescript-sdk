import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { blankEnumSchema } from "../blank-enum.js";
import { messageTypeEnumSchema } from "../message-type-enum.js";

export type BodyType = unknown;

export const bodyTypeSchema: Schema<BodyType> = s.of<BodyType>(
  s.union([s.lazy(() => messageTypeEnumSchema), s.lazy(() => blankEnumSchema), s.unknown()]),
);
