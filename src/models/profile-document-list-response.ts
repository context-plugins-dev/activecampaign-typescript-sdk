import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  aiCustomizationsPaginationMetadataSchema,
  type AiCustomizationsPaginationMetadata,
} from "./ai-customizations-pagination-metadata.js";
import { profileDocumentResponseSchema, type ProfileDocumentResponse } from "./profile-document-response.js";

export type ProfileDocumentListResponse = {
  data: ProfileDocumentResponse[];
  pagination: AiCustomizationsPaginationMetadata;
};

export const profileDocumentListResponseSchema: Schema<ProfileDocumentListResponse> =
  s.object<ProfileDocumentListResponse>({
    data: s.array(s.lazy(() => profileDocumentResponseSchema)),
    pagination: aiCustomizationsPaginationMetadataSchema,
  });
