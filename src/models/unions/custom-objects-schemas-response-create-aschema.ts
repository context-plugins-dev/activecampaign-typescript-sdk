import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { invalidFieldValueSchema, type InvalidFieldValue } from "../invalid-field-value.js";
import { slugConflictSchema, type SlugConflict } from "../slug-conflict.js";

export type CustomObjectsSchemasResponseCreateASchema = InvalidFieldValue | SlugConflict;

export const customObjectsSchemasResponseCreateASchemaSchema: Schema<CustomObjectsSchemasResponseCreateASchema> =
  s.of<CustomObjectsSchemasResponseCreateASchema>(
    s.union([s.lazy(() => invalidFieldValueSchema), s.lazy(() => slugConflictSchema)]),
  );
