import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ProfileDocumentResponse = {
  id: number;
  description: string;
  filename: string;
  fileSizeBytes: number;
  fileExtension: string;
  status: string;
  createdDate: Date;
  enabled: boolean;
  tags?: Tag[];
};

export const profileDocumentResponseSchema: Schema<ProfileDocumentResponse> =
  s.object<ProfileDocumentResponse>({
    id: s.int(),
    description: s.string(),
    filename: s.string(),
    fileSizeBytes: s.int(),
    fileExtension: s.string(),
    status: s.string(),
    createdDate: s.dateTime(),
    enabled: s.boolean(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      fileSizeBytes: "file_size_bytes",
      fileExtension: "file_extension",
      createdDate: "created_date",
    },
  });
