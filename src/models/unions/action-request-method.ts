import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { actionRequestMethodEnumSchema } from "../action-request-method-enum.js";
import { blankEnumSchema } from "../blank-enum.js";

export type ActionRequestMethod = unknown;

export const actionRequestMethodSchema: Schema<ActionRequestMethod> = s.of<ActionRequestMethod>(
  s.union([s.lazy(() => actionRequestMethodEnumSchema), s.lazy(() => blankEnumSchema), s.unknown()]),
);
