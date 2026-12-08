import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UploadedAccountFile = {
  id: string;
  url: string;
  uploadedFile: string;
  contentType?: string;
  originalName?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const uploadedAccountFileProperties: s.Shape<UploadedAccountFile> = {
  id: s.string(),
  url: s.string(),
  uploadedFile: s.string(),
  contentType: s.optional(s.string()),
  originalName: s.optionalNullable(s.string()),
  _keysMap: {
    uploadedFile: "uploaded_file",
    contentType: "content_type",
    originalName: "original_name",
  },
};

export const uploadedAccountFileInternalSchema: Schema<UploadedAccountFile> = s.object<UploadedAccountFile>(
  uploadedAccountFileProperties,
  { additionalProperties: s.json() },
);

export const uploadedAccountFileSchema: Schema<UploadedAccountFile> = s.lazySchema(() =>
  s.object<UploadedAccountFile>(
    {
      ...uploadedAccountFileProperties,
      url: s.string().check(s.url()),
      uploadedFile: s.string().check(s.url()),
      originalName: s.optionalNullable(s.string().check(s.maxLength(255))),
    },
    { additionalProperties: s.json() },
  ),
);
