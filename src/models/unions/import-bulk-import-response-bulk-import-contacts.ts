import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { contactCreateFailSchema, type ContactCreateFail } from "../contact-create-fail.js";
import { otherErrorSchema, type OtherError } from "../other-error.js";

export type ImportBulkImportResponseBulkImportContacts = ContactCreateFail | OtherError;

export const importBulkImportResponseBulkImportContactsSchema: Schema<ImportBulkImportResponseBulkImportContacts> =
  s.of<ImportBulkImportResponseBulkImportContacts>(
    s.union([s.lazy(() => contactCreateFailSchema), s.lazy(() => otherErrorSchema)]),
  );
