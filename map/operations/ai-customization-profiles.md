<!-- Generated file — do not edit; regenerated with the SDK. -->

# AiCustomizationProfiles — operations

Accessor: `client.aiCustomizationProfiles` · Source: `src/resources/ai-customization-profiles.ts` · 7 operations · Request and error types: namespace `AiCustomizationProfiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `activecampaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAiCustomizationsProfilesDelete

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAiCustomizationsProfilesDelete(request: AiCustomizationProfiles.DeleteAiCustomizationsProfilesDeleteRequest, options?: RequestOptions): ApiPromise<undefined, AiCustomizationProfiles.DeleteAiCustomizationsProfilesDeleteError>`
- **Wire**: `DELETE /api/ai-customizations/v1/profiles/{id}`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationProfiles.DeleteAiCustomizationsProfilesDeleteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationProfiles.DeleteAiCustomizationsProfilesDeleteRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### getAiCustomizationsProfilesGet

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAiCustomizationsProfilesGet(request: AiCustomizationProfiles.GetAiCustomizationsProfilesGetRequest, options?: RequestOptions): ApiPromise<ProfileResponse, AiCustomizationProfiles.GetAiCustomizationsProfilesGetError>`
- **Wire**: `GET /api/ai-customizations/v1/profiles/{id}`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ProfileResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationProfiles.GetAiCustomizationsProfilesGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationProfiles.GetAiCustomizationsProfilesGetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileResponse` | `profileResponseSchema` | `src/models/profile-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### getAiCustomizationsProfilesGetByChildAccount

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAiCustomizationsProfilesGetByChildAccount(request: AiCustomizationProfiles.GetAiCustomizationsProfilesGetByChildAccountRequest, options?: RequestOptions): ApiPromise<ApiAiCustomizationsV1ProfilesChildAccountsResponse, AiCustomizationProfiles.GetAiCustomizationsProfilesGetByChildAccountError>`
- **Wire**: `GET /api/ai-customizations/v1/profiles/child-accounts/{childAccountId}`
- **Auth**: `partnerJwtBearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiAiCustomizationsV1ProfilesChildAccountsResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationProfiles.GetAiCustomizationsProfilesGetByChildAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationProfiles.GetAiCustomizationsProfilesGetByChildAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `childAccountId` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiAiCustomizationsV1ProfilesChildAccountsResponse` | `apiAiCustomizationsV1ProfilesChildAccountsResponseSchema` | `src/models/api-ai-customizations-v1-profiles-child-accounts-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### getAiCustomizationsProfilesList

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAiCustomizationsProfilesList(options?: RequestOptions): ApiPromise<ProfileListResponse, AiCustomizationProfiles.GetAiCustomizationsProfilesListError>`
- **Wire**: `GET /api/ai-customizations/v1/profiles`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ProfileListResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationProfiles.GetAiCustomizationsProfilesListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileListResponse` | `profileListResponseSchema` | `src/models/profile-list-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### patchAiCustomizationsProfilesAssignAccounts

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `patchAiCustomizationsProfilesAssignAccounts(request: AiCustomizationProfiles.PatchAiCustomizationsProfilesAssignAccountsRequest, options?: RequestOptions): ApiPromise<undefined, AiCustomizationProfiles.PatchAiCustomizationsProfilesAssignAccountsError>`
- **Wire**: `PATCH /api/ai-customizations/v1/profiles/{id}/accounts`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationProfiles.PatchAiCustomizationsProfilesAssignAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [403] `ApiErrorResponse` · `"apiErrorResponse3"` [404] `ApiErrorResponse` · `"apiErrorResponse4"` [422] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationProfiles.PatchAiCustomizationsProfilesAssignAccountsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOf` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOf` | `assignAccountsToProfileRequestPatchAiCustomizationsProfilesAssignAccountsOneOfSchema` | `src/models/unions/assign-accounts-to-profile-request-patch-ai-customizations-profiles-assign-accounts-one-of.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### patchAiCustomizationsProfilesUpdate

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `patchAiCustomizationsProfilesUpdate(request: AiCustomizationProfiles.PatchAiCustomizationsProfilesUpdateRequest, options?: RequestOptions): ApiPromise<ProfileResponse, AiCustomizationProfiles.PatchAiCustomizationsProfilesUpdateError>`
- **Wire**: `PATCH /api/ai-customizations/v1/profiles/{id}`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ProfileResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationProfiles.PatchAiCustomizationsProfilesUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"apiErrorResponse3"` [409] `ApiErrorResponse` · `"apiErrorResponse4"` [422] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationProfiles.PatchAiCustomizationsProfilesUpdateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |
| `body` | `body` | `UpdateProfileRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateProfileRequest` | `updateProfileRequestSchema` | `src/models/update-profile-request.ts` |
| `ProfileResponse` | `profileResponseSchema` | `src/models/profile-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

### postAiCustomizationsProfilesCreate

- **Server**: `defaultPartnersAiCustomizationDocumentsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `postAiCustomizationsProfilesCreate(request: AiCustomizationProfiles.PostAiCustomizationsProfilesCreateRequest, options?: RequestOptions): ApiPromise<CreateProfileResponse, AiCustomizationProfiles.PostAiCustomizationsProfilesCreateError>`
- **Wire**: `POST /api/ai-customizations/v1/profiles`
- **Auth**: any of `partnerApiKey`, `partnerJwtBearerAuth` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProfileResponse`
- **Error**: `ActivecampaignError` with `kind: "api"`, an instance of `AiCustomizationProfiles.PostAiCustomizationsProfilesCreateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorResponse"` [400] `ApiErrorResponse` · `"error401"` [401] `unknown` · `"apiErrorResponse2"` [404] `ApiErrorResponse` · `"apiErrorResponse3"` [409] `ApiErrorResponse` · `"apiErrorResponse4"` [422] `ApiErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AiCustomizationProfiles.PostAiCustomizationsProfilesCreateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateProfileRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateProfileRequest` | `createProfileRequestSchema` | `src/models/create-profile-request.ts` |
| `CreateProfileResponse` | `createProfileResponseSchema` | `src/models/create-profile-response.ts` |
| `ApiErrorResponse` | `apiErrorResponseSchema` | `src/models/api-error-response.ts` |

