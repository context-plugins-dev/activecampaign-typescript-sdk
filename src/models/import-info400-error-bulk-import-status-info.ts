import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportInfo400ErrorBulkImportStatusInfo = {
  /** @default 0 */
  success?: number;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importInfo400ErrorBulkImportStatusInfoSchema: Schema<ImportInfo400ErrorBulkImportStatusInfo> =
  s.object<ImportInfo400ErrorBulkImportStatusInfo>(
    {
      success: s.defaulted(s.int(), 0),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
