import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type AiCustomizationsPaginationMetadata = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export const aiCustomizationsPaginationMetadataSchema: Schema<AiCustomizationsPaginationMetadata> =
  s.object<AiCustomizationsPaginationMetadata>({
    total: s.int(),
    page: s.int(),
    limit: s.int(),
    totalPages: s.int(),
    _keysMap: {
      totalPages: "total_pages",
    },
  });
