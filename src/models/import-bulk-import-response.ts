import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportBulkImportResponse = {
  /** @default 0 */
  success?: number;
  /** @default 0 */
  queuedContacts?: number;
  batchId?: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importBulkImportResponseSchema: Schema<ImportBulkImportResponse> =
  s.object<ImportBulkImportResponse>(
    {
      success: s.defaulted(s.int(), 0),
      queuedContacts: s.defaulted(s.int(), 0),
      batchId: s.optional(s.string()),
      message: s.optional(s.string()),
      _keysMap: {
        success: "Success",
        queuedContacts: "queued_contacts",
      },
    },
    { additionalProperties: s.json() },
  );
