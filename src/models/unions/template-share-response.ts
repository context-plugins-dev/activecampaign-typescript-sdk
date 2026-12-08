import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { invalidTemplateIdSchema, type InvalidTemplateId } from "../invalid-template-id.js";
import { successSchema, type Success } from "../success.js";

export type TemplateShareResponse = Success | InvalidTemplateId;

export const templateShareResponseSchema: Schema<TemplateShareResponse> = s.of<TemplateShareResponse>(
  s.union([s.lazy(() => successSchema), s.lazy(() => invalidTemplateIdSchema)]),
);
