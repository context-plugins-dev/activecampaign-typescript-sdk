<!-- Generated file — do not edit; regenerated with the SDK. -->

# AiCustomizationInstructions — operations

Accessor: `client.aiCustomizationInstructions` · Source: `src/resources/ai-customization-instructions.ts` · 5 operations · Request and error types: namespace `AiCustomizationInstructions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAiCustomizationsInstructionsDelete

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAiCustomizationsInstructionsDelete(request: AiCustomizationInstructions.DeleteAiCustomizationsInstructionsDeleteRequest, options?: RequestOptions): ApiPromise<undefined, AiCustomizationInstructions.DeleteAiCustomizationsInstructionsDeleteError>`
- **Wire**: `DELETE /api/ai-customizations/v1/profiles/{profile_id}/instructions/{instruction_id}`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationInstructions.DeleteAiCustomizationsInstructionsDeleteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationInstructions.DeleteAiCustomizationsInstructionsDeleteRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `profileId` | `path` | `profile_id` | `number` | yes |
| `instructionId` | `path` | `instruction_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### getAiCustomizationsInstructionsGet

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAiCustomizationsInstructionsGet(request: AiCustomizationInstructions.GetAiCustomizationsInstructionsGetRequest, options?: RequestOptions): ApiPromise<CustomInstructionResponse, AiCustomizationInstructions.GetAiCustomizationsInstructionsGetError>`
- **Wire**: `GET /api/ai-customizations/v1/profiles/{profile_id}/instructions/{instruction_id}`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CustomInstructionResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationInstructions.GetAiCustomizationsInstructionsGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationInstructions.GetAiCustomizationsInstructionsGetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `profileId` | `path` | `profile_id` | `number` | yes |
| `instructionId` | `path` | `instruction_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomInstructionResponse` | `customInstructionResponseSchema` | `src/models/custom-instruction-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### getAiCustomizationsInstructionsList

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAiCustomizationsInstructionsList(request: AiCustomizationInstructions.GetAiCustomizationsInstructionsListRequest, options?: RequestOptions): ApiPromise<CustomInstructionListResponse, AiCustomizationInstructions.GetAiCustomizationsInstructionsListError>`
- **Wire**: `GET /api/ai-customizations/v1/profiles/{profile_id}/instructions`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CustomInstructionListResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationInstructions.GetAiCustomizationsInstructionsListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationInstructions.GetAiCustomizationsInstructionsListRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `profileId` | `path` | `profile_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomInstructionListResponse` | `customInstructionListResponseSchema` | `src/models/custom-instruction-list-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### patchAiCustomizationsInstructionsUpdate

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `patchAiCustomizationsInstructionsUpdate(request: AiCustomizationInstructions.PatchAiCustomizationsInstructionsUpdateRequest, options?: RequestOptions): ApiPromise<CustomInstructionResponse, AiCustomizationInstructions.PatchAiCustomizationsInstructionsUpdateError>`
- **Wire**: `PATCH /api/ai-customizations/v1/profiles/{profile_id}/instructions/{instruction_id}`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CustomInstructionResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationInstructions.PatchAiCustomizationsInstructionsUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"apiErrorResponse3"` [422] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationInstructions.PatchAiCustomizationsInstructionsUpdateRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `profileId` | `path` | `profile_id` | `number` | yes |
| `instructionId` | `path` | `instruction_id` | `number` | yes |
| `body` | `body` | — | `UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOf` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOf` | `updateCustomInstructionRequestPatchAiCustomizationsInstructionsUpdateOneOfSchema` | `src/models/unions/update-custom-instruction-request-patch-ai-customizations-instructions-update-one-of.ts` |
| `CustomInstructionResponse` | `customInstructionResponseSchema` | `src/models/custom-instruction-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### postAiCustomizationsInstructionsCreate

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `postAiCustomizationsInstructionsCreate(request: AiCustomizationInstructions.PostAiCustomizationsInstructionsCreateRequest, options?: RequestOptions): ApiPromise<CreateCustomInstructionResponse, AiCustomizationInstructions.PostAiCustomizationsInstructionsCreateError>`
- **Wire**: `POST /api/ai-customizations/v1/profiles/{profile_id}/instructions`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCustomInstructionResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationInstructions.PostAiCustomizationsInstructionsCreateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"apiErrorResponse3"` [422] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationInstructions.PostAiCustomizationsInstructionsCreateRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `profileId` | `path` | `profile_id` | `number` | yes |
| `body` | `body` | — | `CreateCustomInstructionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateCustomInstructionRequest` | `createCustomInstructionRequestSchema` | `src/models/create-custom-instruction-request.ts` |
| `CreateCustomInstructionResponse` | `createCustomInstructionResponseSchema` | `src/models/create-custom-instruction-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

