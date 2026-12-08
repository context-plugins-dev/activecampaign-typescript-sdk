import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type UpdateDocumentRequest = {
  description?: string | null;
  isEnabled: boolean;
  tags?: Tag[] | null;
};

const updateDocumentRequestProperties: s.Shape<UpdateDocumentRequest> = {
  description: s.optionalNullable(s.string()),
  isEnabled: s.boolean(),
  tags: s.optionalNullable(s.array(s.lazy(() => tagSchema))),
  _keysMap: {
    isEnabled: "is_enabled",
  },
};

export const updateDocumentRequestInternalSchema: Schema<UpdateDocumentRequest> =
  s.object<UpdateDocumentRequest>(updateDocumentRequestProperties);

export const updateDocumentRequestSchema: Schema<UpdateDocumentRequest> = s.lazySchema(() =>
  s.object<UpdateDocumentRequest>({
    ...updateDocumentRequestProperties,
    description: s.optionalNullable(s.string().check(s.maxLength(2000))),
  }),
);
