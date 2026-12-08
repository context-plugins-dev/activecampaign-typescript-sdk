import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { callbackSchema, type Callback } from "./callback.js";
import { contactSchema, type Contact } from "./contact.js";

export type ImportBulkImportRequest = {
  /**
   * An array of objects containing information about a single contact. Up to 250 contacts may be
   * included in a single request. The suggested minimum number of contacts is 10. If less than
   * that, then contact/sync api request should be used.
   */
  contacts: Contact[];
  /** Callback function to notify users when an import is complete. */
  callback?: Callback;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importBulkImportRequestSchema: Schema<ImportBulkImportRequest> =
  s.object<ImportBulkImportRequest>(
    {
      contacts: s.array(s.lazy(() => contactSchema)),
      callback: s.optional(s.lazy(() => callbackSchema)),
    },
    { additionalProperties: s.json() },
  );
