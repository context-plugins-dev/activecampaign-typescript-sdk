<!-- Generated file — do not edit; regenerated with the SDK. -->

# AiCustomizationDocuments — operations

Accessor: `client.aiCustomizationDocuments` · Source: `src/resources/ai-customization-documents.ts` · 6 operations · Request and error types: namespace `AiCustomizationDocuments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAiCustomizationsDocumentsDelete

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAiCustomizationsDocumentsDelete(request: AiCustomizationDocuments.DeleteAiCustomizationsDocumentsDeleteRequest, options?: RequestOptions): ApiPromise<undefined, AiCustomizationDocuments.DeleteAiCustomizationsDocumentsDeleteError>`
- **Wire**: `DELETE /api/ai-customizations/v1/profiles/{profile_id}/documents/{document_id}`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationDocuments.DeleteAiCustomizationsDocumentsDeleteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationDocuments.DeleteAiCustomizationsDocumentsDeleteRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `profileId` | `path` | `profile_id` | `number` | yes |
| `documentId` | `path` | `document_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### getAiCustomizationsDocumentsDownload

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAiCustomizationsDocumentsDownload(request: AiCustomizationDocuments.GetAiCustomizationsDocumentsDownloadRequest, options?: RequestOptions): ApiPromise<DocumentDownloadUrlResponse, AiCustomizationDocuments.GetAiCustomizationsDocumentsDownloadError>`
- **Wire**: `GET /api/ai-customizations/v1/profiles/{profile_id}/documents/{document_id}/download`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DocumentDownloadUrlResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationDocuments.GetAiCustomizationsDocumentsDownloadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationDocuments.GetAiCustomizationsDocumentsDownloadRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `profileId` | `path` | `profile_id` | `number` | yes |
| `documentId` | `path` | `document_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DocumentDownloadUrlResponse` | `documentDownloadUrlResponseSchema` | `src/models/document-download-url-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### getAiCustomizationsDocumentsGet

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAiCustomizationsDocumentsGet(request: AiCustomizationDocuments.GetAiCustomizationsDocumentsGetRequest, options?: RequestOptions): ApiPromise<ProfileDocumentResponse, AiCustomizationDocuments.GetAiCustomizationsDocumentsGetError>`
- **Wire**: `GET /api/ai-customizations/v1/profiles/{profile_id}/documents/{document_id}`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ProfileDocumentResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationDocuments.GetAiCustomizationsDocumentsGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationDocuments.GetAiCustomizationsDocumentsGetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `profileId` | `path` | `profile_id` | `number` | yes |
| `documentId` | `path` | `document_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileDocumentResponse` | `profileDocumentResponseSchema` | `src/models/profile-document-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### getAiCustomizationsDocumentsList

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAiCustomizationsDocumentsList(request: AiCustomizationDocuments.GetAiCustomizationsDocumentsListRequest, options?: RequestOptions): ApiPromise<ProfileDocumentListResponse, AiCustomizationDocuments.GetAiCustomizationsDocumentsListError>`
- **Wire**: `GET /api/ai-customizations/v1/profiles/{profile_id}/documents`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ProfileDocumentListResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationDocuments.GetAiCustomizationsDocumentsListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationDocuments.GetAiCustomizationsDocumentsListRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `profileId` | `path` | `profile_id` | `number` | yes | — |
| `page` | `query` | — | `number` | no | `1` |
| `limit` | `query` | — | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileDocumentListResponse` | `profileDocumentListResponseSchema` | `src/models/profile-document-list-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### patchAiCustomizationsDocumentsUpdate

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `patchAiCustomizationsDocumentsUpdate(request: AiCustomizationDocuments.PatchAiCustomizationsDocumentsUpdateRequest, options?: RequestOptions): ApiPromise<ProfileDocumentResponse, AiCustomizationDocuments.PatchAiCustomizationsDocumentsUpdateError>`
- **Wire**: `PATCH /api/ai-customizations/v1/profiles/{profile_id}/documents/{document_id}`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ProfileDocumentResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationDocuments.PatchAiCustomizationsDocumentsUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationDocuments.PatchAiCustomizationsDocumentsUpdateRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `profileId` | `path` | `profile_id` | `number` | yes |
| `documentId` | `path` | `document_id` | `number` | yes |
| `body` | `body` | — | `UpdateDocumentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateDocumentRequest` | `updateDocumentRequestSchema` | `src/models/update-document-request.ts` |
| `ProfileDocumentResponse` | `profileDocumentResponseSchema` | `src/models/profile-document-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### postAiCustomizationsDocumentsUpload

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `postAiCustomizationsDocumentsUpload(request: AiCustomizationDocuments.PostAiCustomizationsDocumentsUploadRequest, options?: RequestOptions): ApiPromise<ProfileDocumentResponse, AiCustomizationDocuments.PostAiCustomizationsDocumentsUploadError>`
- **Wire**: `POST /api/ai-customizations/v1/profiles/{profile_id}/documents`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: `multipart/form-data` — every field marked `form`. `file` is a file part, framed as bytes rather than encoded. The platform writes the boundary, or the SDK does when a file part streams
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ProfileDocumentResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationDocuments.PostAiCustomizationsDocumentsUploadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationDocuments.PostAiCustomizationsDocumentsUploadRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `profileId` | `path` | `profile_id` | `string` | yes |
| `file` | `form` | — | `FileInput` | yes |
| `description` | `form` | — | `string` | no |
| `tags` | `form` | — | `Tag[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Tag` | `tagSchema` | `src/models/tag.ts` |
| `ProfileDocumentResponse` | `profileDocumentResponseSchema` | `src/models/profile-document-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

